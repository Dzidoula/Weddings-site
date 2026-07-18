import fs from 'fs'

const geo = JSON.parse(fs.readFileSync('benin.json', 'utf8'))
const ring = geo.features[0].geometry.coordinates[0]
const lons = ring.map((p) => p[0])
const lats = ring.map((p) => p[1])
const minLon = Math.min(...lons)
const maxLon = Math.max(...lons)
const minLat = Math.min(...lats)
const maxLat = Math.max(...lats)

const W = 240
const H = 420
const padL = 28
const padR = 28
const padT = 18
const padB = 36
const usableW = W - padL - padR
const usableH = H - padT - padB

function project(lon, lat) {
  const x = padL + ((lon - minLon) / (maxLon - minLon)) * usableW
  const y = padT + ((maxLat - lat) / (maxLat - minLat)) * usableH
  return [x, y]
}

const step = 2
const pts = []
for (let i = 0; i < ring.length; i += step) {
  pts.push(project(ring[i][0], ring[i][1]))
}

const d =
  pts
    .map((p, i) => {
      const x = p[0].toFixed(1)
      const y = p[1].toFixed(1)
      return i === 0 ? `M${x} ${y}` : `L${x} ${y}`
    })
    .join(' ') + ' Z'

const cityDefs = [
  { id: 'cotonou', name: 'Cotonou', role: 'Siege', lon: 2.43, lat: 6.37, labelSide: 'right' },
  {
    id: 'porto-novo',
    name: 'Porto-Novo',
    role: 'Capitale',
    lon: 2.63,
    lat: 6.5,
    labelSide: 'right',
  },
  {
    id: 'calavi',
    name: 'Abomey-Calavi',
    role: 'Intervention',
    lon: 2.35,
    lat: 6.45,
    labelSide: 'left',
  },
  { id: 'ouidah', name: 'Ouidah', role: 'Cote', lon: 2.08, lat: 6.37, labelSide: 'left' },
  { id: 'parakou', name: 'Parakou', role: 'Nord', lon: 2.63, lat: 9.34, labelSide: 'right' },
]

const cities = cityDefs.map((city) => {
  const [x, y] = project(city.lon, city.lat)
  return {
    id: city.id,
    name: city.name,
    role: city.role,
    x: +x.toFixed(1),
    y: +y.toFixed(1),
    labelSide: city.labelSide,
  }
})

// Fix accents after ASCII-safe generation
cities.find((c) => c.id === 'cotonou').role = 'Siège'
cities.find((c) => c.id === 'ouidah').role = 'Côte'

const out = `export const BENIN_MAP_VIEWBOX = '0 0 ${W} ${H}'

export const BENIN_OUTLINE = ${JSON.stringify(d)}

export const BENIN_CITIES = ${JSON.stringify(cities, null, 2)}
`

fs.writeFileSync('src/data/beninMap.js', out, 'utf8')
console.log('OK', cities)
