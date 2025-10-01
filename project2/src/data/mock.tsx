import t from "../../public/bilder/sett1/besseggenLokasjon.png"
import galdhøppiggen from "../../public/bilder/sett2/GaldhøpiggenLokasjon.png"
import hakkeset from "../../public/bilder/sett3/hakkesetLokasjon.png"
export default 
[
  {
    "id": 1,
    "name": "Besseggen",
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
    "name": "Galdhøpiggen",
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
    "name": "Rundtur: Hakkeset - Geilo",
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
  }
]
