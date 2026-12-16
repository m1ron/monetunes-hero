// Collection societies: the marquee logos and the six nodes of the hub diagram (geometry from monetunes.com)
import aacimh from '../assets/societies/aacimh.webp'
import abramus from '../assets/societies/abramus.webp'
import acam from '../assets/societies/acam.webp'
import acdam from '../assets/societies/acdam.webp'
import acum from '../assets/societies/acum.webp'
import addaf from '../assets/societies/addaf.webp'
import aei from '../assets/societies/aei.webp'
import agadu from '../assets/societies/agadu.webp'
import akkaLaa from '../assets/societies/akka-laa.webp'
import akm from '../assets/societies/akm.webp'
import albautor from '../assets/societies/albautor.webp'
import amar from '../assets/societies/amar.webp'
import prs from '../assets/hub/prs.png'
import gema from '../assets/hub/gema.png'
import sacem from '../assets/hub/sacem.png'
import ascap from '../assets/hub/ascap.png'
import jasrac from '../assets/hub/jasrac.png'

export type SocietyLogo = { name: string; src: string }

export const SOCIETY_LOGOS: SocietyLogo[] = [
  { name: 'AACIMH', src: aacimh },
  { name: 'ABRAMUS', src: abramus },
  { name: 'ACAM', src: acam },
  { name: 'ACDAM', src: acdam },
  { name: 'ACUM', src: acum },
  { name: 'ADDAF', src: addaf },
  { name: 'AEI', src: aei },
  { name: 'AGADU', src: agadu },
  { name: 'AKKA/LAA', src: akkaLaa },
  { name: 'AKM', src: akm },
  { name: 'ALBAUTOR', src: albautor },
  { name: 'AMAR', src: amar },
]

/** A node of the hub diagram, in the SVG's own coordinates */
export type HubNode = {
  name: string
  /** Node centre */
  x: number
  y: number
  /** Line from the hub edge (x1, y1) to the node edge (x2, y2) */
  line: [x1: number, y1: number, x2: number, y2: number]
  logo?: { src: string; size: number }
  /** Seconds, as on the live site */
  duration: number
  delay: number
  /** Share of the cycle (%) the comet takes to reach the hub; picks the keyframe set */
  travel: 40 | 42 | 45 | 55 | 58 | 60
}

export const HUB_NODES: HubNode[] = [
  { name: 'PRS for Music', x: 410, y: 200, line: [550, 276.5, 459.1, 226.8], logo: { src: prs, size: 38 }, duration: 2.248, delay: 0, travel: 55 },
  { name: 'GEMA', x: 410, y: 318, line: [550, 318, 466, 318], logo: { src: gema, size: 37 }, duration: 2.784, delay: 0.913, travel: 42 },
  { name: 'SACEM', x: 410, y: 436, line: [550, 359.5, 459.1, 409.2], logo: { src: sacem, size: 50 }, duration: 1.958, delay: 1.61, travel: 60 },
  { name: 'ASCAP', x: 842, y: 200, line: [702, 276.5, 792.9, 226.8], logo: { src: ascap, size: 56 }, duration: 2.581, delay: 0.392, travel: 45 },
  { name: 'JASRAC', x: 842, y: 318, line: [702, 318, 786, 318], logo: { src: jasrac, size: 56 }, duration: 2.146, delay: 2.088, travel: 58 },
  { name: '200+ societies', x: 842, y: 436, line: [702, 359.5, 792.9, 409.2], duration: 3.074, delay: 1.232, travel: 40 },
]
