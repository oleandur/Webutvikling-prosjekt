import { gql } from 'apollo-server';
import { pool } from './db.js';

export const typeDefs = gql`
  # NB: ASCII only in names!
  enum RouteType { FOTRUTE SKILOYPE SYKKELRUTE ANNENRUTE }
  enum RouteSort { LENGTH_DESC LENGTH_ASC }

  type Route {
    id: ID!
    type: RouteType!     # enum, ikke fri tekst
    name: String
    grade: String
    lengthMeters: Float
    geojson: String!
  }

  type Query {
    routesNear(lon: Float!, lat: Float!, first: Int = 50): [Route!]!
    routesByBbox(
      minLon: Float!, minLat: Float!, maxLon: Float!, maxLat: Float!,
      first: Int = 50, offset: Int = 0, sort: RouteSort = LENGTH_DESC
    ): [Route!]!
    searchRoutes(q: String, type: RouteType, grade: String, first: Int = 50, offset: Int = 0): [Route!]!
    route(id: ID!): Route
  }
`;

const toDbType: Record<string, string> = {
  FOTRUTE: 'fotrute',
  SKILOYPE: 'skiløype',     // DB har 'ø' – det går fint i SQL/UTF-8
  SYKKELRUTE: 'sykkelrute',
  ANNENRUTE: 'annenrute',
};

const fromDbType: Record<string, string> = {
  'fotrute': 'FOTRUTE',
  'skiløype': 'SKILOYPE',
  'sykkelrute': 'SYKKELRUTE',
  'annenrute': 'ANNENRUTE',
};

const mapRow = (r: any) => ({
  id: r.id,
  type: fromDbType[r.type] ?? 'ANNENRUTE', // fall-back
  name: r.name,
  grade: r.grade,
  lengthMeters: r.length,
  geojson: r.geojson,
});

export const resolvers = {
  Query: {
    async routesNear(_: any, { lon, lat, first }: any) {
      const sql = `
        SELECT id, type, rutenavn AS name, gradering AS grade,
               ST_Length(geom) AS length,
               ST_AsGeoJSON(ST_Transform(geom,4326)) AS geojson
        FROM public.routes_mv
        ORDER BY geom <-> ST_Transform(ST_SetSRID(ST_MakePoint($1,$2),4326),25833)
        LIMIT $3`;
      const { rows } = await pool.query(sql, [lon, lat, first]);
      return rows.map(mapRow);
    },

    async routesByBbox(_: any, { minLon, minLat, maxLon, maxLat, first, offset, sort }: any) {
      const order = sort === 'LENGTH_ASC' ? 'ASC' : 'DESC';
      const sql = `
        WITH box AS (SELECT ST_Transform(ST_MakeEnvelope($1,$2,$3,$4,4326),25833) env)
        SELECT id, type, rutenavn AS name, gradering AS grade,
               ST_Length(geom) AS length,
               ST_AsGeoJSON(ST_Transform(geom,4326)) AS geojson
        FROM public.routes_mv, box
        WHERE geom && env AND ST_Intersects(geom, env)
        ORDER BY ST_Length(geom) ${order}
        LIMIT $5 OFFSET $6`;
      const { rows } = await pool.query(sql, [minLon, minLat, maxLon, maxLat, first, offset]);
      return rows.map(mapRow);
    },

    async searchRoutes(_: any, { q, type, grade, first, offset }: any) {
      const dbType = type ? toDbType[type] : null;
      const sql = `
        SELECT id, type, rutenavn AS name, gradering AS grade,
               ST_Length(geom) AS length,
               ST_AsGeoJSON(ST_Transform(geom,4326)) AS geojson
        FROM public.routes_mv
        WHERE ($1::text IS NULL OR tsv @@ plainto_tsquery('norwegian', unaccent($1)))
          AND ($2::text IS NULL OR type = $2)
          AND ($3::text IS NULL OR gradering = $3)
        ORDER BY ts_rank(tsv, plainto_tsquery('norwegian', unaccent($1))) DESC
        LIMIT $4 OFFSET $5`;
      const { rows } = await pool.query(sql, [q ?? null, dbType, grade ?? null, first, offset]);
      return rows.map(mapRow);
    },

    async route(_: any, { id }: any) {
      const { rows } = await pool.query(
        `SELECT id, type, rutenavn AS name, gradering AS grade,
                ST_Length(geom) AS length,
                ST_AsGeoJSON(ST_Transform(geom,4326)) AS geojson
         FROM public.routes_mv WHERE id = $1 LIMIT 1`, [id]);
      return rows[0] ? mapRow(rows[0]) : null;
    },
  },
};