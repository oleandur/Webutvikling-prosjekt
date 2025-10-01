import t from "../../public/bilder/sett1/besseggenLokasjon.png"
import galdhøppiggen from "../../public/bilder/sett2/galdhøpiggenLokasjon.png"
import hakkeset from "../../public/bilder/sett3/hakkesetLokasjon.png"
import storeBjørn from "../../public/bilder/Sett4/storebjørnLokasjon.png"
export default 
[
  {
    "id": 1,
    "navn": "Besseggen",
    "lokasjon": "jotunheimen",
    "turtype": "fot",
    "info": {
      "lengde": "13.7 km",
      "høydemeter": "1020 Høydemeter",
      "tid": "8 timer"
    },
    "vanskelighetsgrad": "vanskelig",
    "bilder": {
      "lokasjon": "/bilder/lokasjon/jotunheimen.png",
      "sti": "/bilder/sett1/bessegen.png",
      "galleri": t
    }
  },
  {
    "id": 2,
    "navn": "Galdhøpiggen",
    "lokasjon": "jotunheimen",
    "turtype": "fot",
    "info": {
      "lengde": "11.5 km",
      "høydemeter": "1415 Høydemeter",
      "tid": "9 timer"
    },
    "vanskelighetsgrad": "vanskelig",
    "bilder": {
      "lokasjon": "/bilder/lokasjon/jotunheimen.png",
      "sti": "/bilder/sett2/Galdhøpiggen.png",
      "galleri": galdhøppiggen
    }
  },
  {
    "id": 3,
    "navn": "Rundtur: Hakkeset - Geilo",
    "lokasjon": "Geilo",
    "turtype": "ski",
    "info": {
      "lengde": "40.6 km",
      "høydemeter": "1093 Høydemeter",
      "tid": "5 timer"
    },
    "vanskelighetsgrad": "middels",
    "bilder": {
      "lokasjon": "/bilder/lokasjon/Geilo.png",
      "sti": "/bilder/sett3/hakkeset.png",
      "galleri": hakkeset
    }
  },
  {
    "id": 4,
    "navn": "Topptur Leirvassbu til Storebjørn",
    "lokasjon": "Jotunheimen",
    "turtype": "ski",
    "info": {
      "lengde": "8.2 km",
      "høydemeter": "1013 Høydemeter",
      "tid": "6 timer"
    },
    "vanskelighetsgrad": "Vanskelig",
    "bilder": {
      "lokasjon": "/bilder/lokasjon/Geilo.png",
      "sti": "/bilder/sett3/hakkeset.png",
      "galleri": storeBjørn
    }
  }
]
