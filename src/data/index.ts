import bimCore from '../data/vocabulary/bim-core.json'
import costQto from '../data/vocabulary/cost-qto.json'
import type { Topic } from '../types'

export const ALL_TOPICS: Topic[] = [
  bimCore as Topic,
  costQto as Topic,
]

export function getAllWords() {
  return ALL_TOPICS.flatMap((t) => t.words)
}

export function getTopicById(topicName: string) {
  return ALL_TOPICS.find((t) => t.topic === topicName)
}
