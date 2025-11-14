// Ensure JWT secret is stable for tests
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
import { describe, expect, it, vi } from 'vitest';
import {
  toDbTurtype,
  fromDbTurtype,
  toDbVanske,
  fromDbVanske,
  mapRow,
  sortToSql,
} from '../../src/modules/tur/mappers.js';
import { signJwt } from '../../src/common/auth.js';
import { toIso } from '../../src/common/util/dates.js';
import * as reviewService from '../../src/modules/review/service.js';
import * as reviewRepo from '../../src/modules/review/repo.js';
import jwt, { type JwtPayload } from 'jsonwebtoken';


describe('Enum mappers', () => {
  describe('toDbTurtype', () => {
    it('mapper GraphQL turtype til database format', () => {
      expect(toDbTurtype.FOT).toBe('fot');
      expect(toDbTurtype.SKI).toBe('ski');
      expect(toDbTurtype.SYKKEL).toBe('sykkel');
      expect(toDbTurtype.BREVANDRING).toBe('brevandring');
      expect(toDbTurtype.ANNET).toBe('annet');
    });
  });

  describe('fromDbTurtype', () => {
    it('mapper database turtype til GraphQL format', () => {
      expect(fromDbTurtype.fot).toBe('FOT');
      expect(fromDbTurtype.ski).toBe('SKI');
      expect(fromDbTurtype.sykkel).toBe('SYKKEL');
      expect(fromDbTurtype.brevandring).toBe('BREVANDRING');
      expect(fromDbTurtype.annet).toBe('ANNET');
    });
  });

  describe('toDbVanske', () => {
    it('mapper GraphQL vanskelighetsgrad til database format', () => {
      expect(toDbVanske.LETT).toBe('lett');
      expect(toDbVanske.MODERAT).toBe('moderat');
      expect(toDbVanske.VANSKELIG).toBe('vanskelig');
    });
  });

  describe('fromDbVanske', () => {
    it('mapper database vanskelighetsgrad til GraphQL format', () => {
      expect(fromDbVanske.lett).toBe('LETT');
      expect(fromDbVanske.moderat).toBe('MODERAT');
      expect(fromDbVanske.vanskelig).toBe('VANSKELIG');
    });
  });
});

describe('mapRow', () => {
  it('mapper database row til Tur objekt', () => {
    const dbRow = {
      id: 1,
      navn: 'Test Tur',
      lokasjon: 'Trondheim',
      turtype: 'fot',
      lengde_km: 5.5,
      hoydemeter: 300,
      tid: '2 timer',
      vanskelighetsgrad: 'moderat',
      bilder_sti: '/images/test.jpg',
      bilder_galleri: '/gallery/test',
      lat: null,
      lon: null
    };

    const result = mapRow(dbRow);

    expect(result).toEqual({
      id: 1,
      navn: 'Test Tur',
      lokasjon: 'Trondheim',
      turtype: 'FOT',
      lengdeKm: 5.5,
      hoydemeter: 300,
      tid: '2 timer',
      vanskelighetsgrad: 'MODERAT',
      bilderSti: '/images/test.jpg',
      bilderGalleri: '/gallery/test',
      lat: null,
      lon: null
    });
  });

  it('håndterer null verdier', () => {
    const dbRow = {
      id: 2,
      navn: 'Minimal Tur',
      lokasjon: null,
      turtype: 'ski',
      lengde_km: null,
      hoydemeter: null,
      tid: null,
      vanskelighetsgrad: 'lett',
      bilder_sti: null,
      bilder_galleri: null,
      lat: null,
      lon: null
    };

    const result = mapRow(dbRow);

    expect(result.lengdeKm).toBeNull();
    expect(result.lokasjon).toBeNull();
    expect(result.turtype).toBe('SKI');
  });

  it('bruker fallback verdier for ukjente enum typer', () => {
    const dbRow = {
      id: 3,
      navn: 'Unknown Type',
      lokasjon: 'Oslo',
      turtype: 'unknown_type',
      lengde_km: 10,
      hoydemeter: 500,
      tid: '3 timer',
      vanskelighetsgrad: 'unknown_difficulty',
      bilder_sti: null,
      bilder_galleri: null,
      lat: null,
      lon: null
    };

    const result = mapRow(dbRow);

    expect(result.turtype).toBe('ANNET');
    expect(result.vanskelighetsgrad).toBe('MODERAT');
  });
});

describe('sortToSql', () => {
  it('returnerer riktig SQL ORDER BY clause for alle sorteringsalternativer', () => {
    expect(sortToSql('LENGDE_ASC')).toBe('lengde_km ASC NULLS LAST');
    expect(sortToSql('LENGDE_DESC')).toBe('lengde_km DESC NULLS LAST');
    expect(sortToSql('HOYDE_ASC')).toBe('hoydemeter ASC NULLS LAST');
    expect(sortToSql('HOYDE_DESC')).toBe('hoydemeter DESC NULLS LAST');
    expect(sortToSql('NAVN_ASC')).toBe('navn ASC');
    expect(sortToSql('NAVN_DESC')).toBe('navn DESC');
  });

  it('bruker default sortering for undefined eller ukjent verdi', () => {
    expect(sortToSql()).toBe('navn ASC');
    expect(sortToSql('INVALID')).toBe('navn ASC');
    expect(sortToSql('')).toBe('navn ASC');
  });
});

describe('signJwt', () => {
  it('oppretter gyldig JWT token', () => {
    const token = signJwt('123');              // <—
    const decoded = jwt.verify(token, "dev-secret") as JwtPayload;
    expect(decoded.uid).toBe('123');
  });

  it('inkluderer utløpsdato på 7 dager', () => {
    const token = signJwt('456');              // <—
    const decoded = jwt.verify(token, "dev-secret") as JwtPayload;
    if (decoded.exp === undefined || decoded.iat === undefined) {
      throw new Error('Token mangler exp eller iat');
    }
    expect(decoded.exp - decoded.iat).toBe(7 * 24 * 60 * 60);
  });
});

describe('toIso', () => {
  it('konverterer Date objekt til ISO string', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    const result = toIso(date);

    expect(result).toBe('2024-01-15T10:30:00.000Z');
  });

  it('konverterer timestamp til ISO string', () => {
    const timestamp = 1705315800000; // 2024-01-15T10:30:00Z
    const result = toIso(timestamp);

    expect(result).toContain('2024-01-15');
  });

  it('konverterer string dato til ISO string', () => {
    const dateStr = '2024-01-15';
    const result = toIso(dateStr);

    expect(result).toContain('2024-01-15');
  });
});

describe('mapReview', () => {
  it('mapper database review row til service Review objekt (includes userId + ISO dates)', async () => {
    const dbRow = {
      id: 1,
      tur_id: 10,
      melding: 'Flott tur!',
      rating: 5,
      created_at: new Date('2024-01-15T10:00:00Z'),
      updated_at: new Date('2024-01-15T11:00:00Z'),
      user_id: '123',
    };

    // Mock the repo used by the service so reviewsByTur returns our row
    vi.spyOn(reviewRepo, 'listByTur').mockResolvedValueOnce([dbRow]);

    const res = await reviewService.reviewsByTur(
      {} as unknown as Parameters<typeof reviewService.reviewsByTur>[0], { turId: 10 });
    const result = res[0];
    expect(result).toBeDefined();

    expect(result).toEqual({
      id: 1,
      turId: 10,
      userId: '123',
      melding: 'Flott tur!',
      rating: 5,
      createdAt: '2024-01-15T10:00:00.000Z',
      updatedAt: '2024-01-15T11:00:00.000Z',
    });
  });

  it('håndterer null melding', async () => {
    const dbRow = {
      id: 2,
      tur_id: 20,
      melding: null,
      rating: 3,
      created_at: new Date('2024-01-15T10:00:00Z'),
      updated_at: new Date('2024-01-15T10:00:00Z'),
      user_id: '456',
    };

    vi.spyOn(reviewRepo, 'listByTur').mockResolvedValueOnce([dbRow]);

    const res = await reviewService.reviewsByTur(
      {} as unknown as Parameters<typeof reviewService.reviewsByTur>[0], { turId: 20 });
    const result = res[0];
    expect(result).toBeDefined();

    expect(result!.melding).toBeNull();
    expect(result!.rating).toBe(3);
    expect(result!.userId).toBe('456');
  });
});