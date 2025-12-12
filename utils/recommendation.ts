/**
 * 推荐结果相关的工具函数
 */

export interface JobRecommendation {
  匹配度评分: number
  公司名称: string
  岗位名称: string
  所属行业: string
  任职要求: string[]
  其他需求?: string[]
  学历: string
  所在地产: string
  薪资范围: string
  匹配理由: string[]
}

export interface RecommendationsData {
  recommendations: JobRecommendation[]
}

/**
 * 检测内容是否为JSON格式的推荐结果
 */
export function isRecommendationsJSON(content: string): boolean {
  try {
    const parsed = JSON.parse(content)
    return (
      parsed
      && typeof parsed === 'object'
      && Array.isArray(parsed.recommendations)
      && parsed.recommendations.length > 0
      && parsed.recommendations[0].匹配度评分 !== undefined
    )
  } catch {
    return false
  }
}

/**
 * 解析推荐结果JSON
 */
export function parseRecommendations(content: string): RecommendationsData | null {
  try {
    const parsed = JSON.parse(content)
    if (isRecommendationsJSON(content)) {
      return parsed as RecommendationsData
    }
    return null
  } catch {
    return null
  }
}

/**
 * 获取匹配度评分的颜色类
 */
export function getMatchScoreColor(score: number): string {
  if (score >= 80) { return 'text-green-600 bg-green-50' }
  if (score >= 60) { return 'text-blue-600 bg-blue-50' }
  if (score >= 40) { return 'text-yellow-600 bg-yellow-50' }
  return 'text-gray-600 bg-gray-50'
}

/**
 * 获取匹配度评分的标签文本
 */
export function getMatchScoreLabel(score: number): string {
  if (score >= 80) { return '高度匹配' }
  if (score >= 60) { return '较为匹配' }
  if (score >= 40) { return '一般匹配' }
  return '较低匹配'
}
