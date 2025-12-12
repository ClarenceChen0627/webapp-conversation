'use client'
import type { FC } from 'react'
import React, { useRef } from 'react'
import type { RecommendationsData } from '@/utils/recommendation'
import { getMatchScoreColor, getMatchScoreLabel } from '@/utils/recommendation'
import Button from '@/app/components/base/button'
import { ArrowDownTrayIcon, PrinterIcon } from '@heroicons/react/24/outline'

interface IRecommendationReportProps {
  data: RecommendationsData
  onDownload?: () => void
}

/**
 * 招聘推荐报告组件
 */
const RecommendationReport: FC<IRecommendationReportProps> = ({ data }) => {
  const reportRef = useRef<HTMLDivElement>(null)

  /**
   * 下载为HTML文件
   */
  const handleDownloadHTML = () => {
    const generateHTML = () => {
      let html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>职位推荐报告</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background: #f9fafb;
      padding: 40px 20px;
    }
    .report-container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      padding: 48px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .report-header {
      border-bottom: 4px solid #2563eb;
      padding-bottom: 24px;
      margin-bottom: 32px;
    }
    .report-title {
      font-size: 32px;
      font-weight: 700;
      color: #1e40af;
      margin-bottom: 8px;
    }
    .report-subtitle {
      font-size: 16px;
      color: #6b7280;
    }
    .report-date {
      margin-top: 12px;
      font-size: 14px;
      color: #9ca3af;
    }
    .summary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 24px;
      border-radius: 8px;
      margin-bottom: 32px;
    }
    .summary-title {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .summary-count {
      font-size: 36px;
      font-weight: 700;
    }
    .recommendation-card {
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 24px;
      background: white;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .company-info {
      flex: 1;
    }
    .company-name {
      font-size: 24px;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 4px;
    }
    .job-title {
      font-size: 18px;
      color: #4b5563;
      margin-bottom: 8px;
    }
    .job-meta {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 14px;
      color: #6b7280;
    }
    .match-score {
      display: inline-block;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
    }
    .match-score.high { background: #dcfce7; color: #16a34a; }
    .match-score.medium { background: #dbeafe; color: #2563eb; }
    .match-score.low { background: #fef3c7; color: #ca8a04; }
    .section {
      margin-top: 20px;
    }
    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e5e7eb;
    }
    .tag-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tag {
      background: #f3f4f6;
      color: #374151;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 14px;
      display: inline-block;
    }
    .tag.requirement {
      background: #eff6ff;
      color: #1e40af;
    }
    .reason-list {
      list-style: none;
      padding: 0;
    }
    .reason-item {
      padding: 12px;
      background: #f9fafb;
      border-left: 4px solid #3b82f6;
      margin-bottom: 8px;
      border-radius: 4px;
      font-size: 14px;
      color: #4b5563;
    }
    .footer {
      margin-top: 48px;
      padding-top: 24px;
      border-top: 2px solid #e5e7eb;
      text-align: center;
      color: #9ca3af;
      font-size: 14px;
    }
    @media print {
      body { background: white; padding: 0; }
      .report-container { box-shadow: none; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="report-container">
    <div class="report-header">
      <h1 class="report-title">职位推荐报告</h1>
      <p class="report-subtitle">为您精选的优质职位机会</p>
      <p class="report-date">生成时间：${new Date().toLocaleString('zh-CN')}</p>
    </div>

    <div class="summary">
      <div class="summary-title">推荐概览</div>
      <div class="summary-count">共找到 <span style="color: #fbbf24;">${data.recommendations.length}</span> 个匹配职位</div>
    </div>

    <div class="recommendations-list">
`

      data.recommendations.forEach((rec) => {
        const scoreClass = rec.匹配度评分 >= 80 ? 'high' : rec.匹配度评分 >= 60 ? 'medium' : 'low'
        const scoreLabel = rec.匹配度评分 >= 80 ? '高度匹配' : rec.匹配度评分 >= 60 ? '较为匹配' : rec.匹配度评分 >= 40 ? '一般匹配' : '较低匹配'

        html += `
      <div class="recommendation-card">
        <div class="card-header">
          <div class="company-info">
            <div class="company-name">${rec.公司名称}</div>
            <div class="job-title">${rec.岗位名称}</div>
            <div class="job-meta">
              <span>📍 ${rec.所在地产}</span>
              <span>🏢 ${rec.所属行业}</span>
              <span>💼 ${rec.学历}</span>
              <span style="color: #16a34a; font-weight: 600;">💰 ${rec.薪资范围}</span>
            </div>
          </div>
          <div class="match-score ${scoreClass}">
            <div style="font-size: 24px;">${rec.匹配度评分}%</div>
            <div style="font-size: 12px; margin-top: 4px;">${scoreLabel}</div>
          </div>
        </div>

        <div class="section">
          <h4 class="section-title">任职要求</h4>
          <div class="tag-list">
`
        rec.任职要求.forEach((req) => {
          html += `            <span class="tag requirement">${req}</span>\n`
        })

        html += `          </div>
        </div>
`

        if (rec.其他需求 && rec.其他需求.length > 0) {
          html += `
        <div class="section">
          <h4 class="section-title">其他需求</h4>
          <div class="tag-list">
`
          rec.其他需求.forEach((req) => {
            html += `            <span class="tag">${req}</span>\n`
          })
          html += `          </div>
        </div>
`
        }

        html += `
        <div class="section">
          <h4 class="section-title">匹配理由</h4>
          <ul class="reason-list">
`
        rec.匹配理由.forEach((reason) => {
          html += `            <li class="reason-item">${reason}</li>\n`
        })

        html += `          </ul>
        </div>
      </div>
`
      })

      html += `
    </div>

    <div class="footer">
      <p>本报告由智能招聘推荐系统生成 | ${new Date().toLocaleDateString('zh-CN')}</p>
      <p style="margin-top: 8px;">祝您求职顺利，找到心仪的工作！</p>
    </div>
  </div>
</body>
</html>
`
      return html
    }

    const htmlContent = generateHTML()
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `职位推荐报告-${new Date().toISOString().split('T')[0]}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  /**
   * 打印报告（可导出为PDF）
   */
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="relative">
      {/* 操作按钮 */}
      <div className="absolute -top-2 right-0 flex gap-2 z-10 print:hidden mb-2">
        <Button
          onClick={handleDownloadHTML}
          className="flex items-center gap-1.5 bg-white hover:bg-gray-50 border border-gray-300 text-xs px-3 py-1.5 h-auto shadow-sm"
        >
          <ArrowDownTrayIcon className="w-3.5 h-3.5" />
          <span>下载</span>
        </Button>
        <Button
          onClick={handlePrint}
          className="flex items-center gap-1.5 bg-white hover:bg-gray-50 border border-gray-300 text-xs px-3 py-1.5 h-auto shadow-sm"
        >
          <PrinterIcon className="w-3.5 h-3.5" />
          <span>打印</span>
        </Button>
      </div>

      {/* 报告内容 */}
      <div ref={reportRef} className="bg-white rounded-xl shadow-lg p-4 md:p-6 lg:p-8 print:shadow-none print:p-4 mt-10 md:mt-8 -mx-2 md:-mx-4">
        {/* 报告头部 */}
        <div className="border-b-4 border-blue-600 pb-4 md:pb-6 mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-800 mb-2">
            职位推荐报告
          </h1>
          <p className="text-gray-600 text-lg">
            为您精选的优质职位机会
          </p>
          <p className="text-gray-400 text-sm mt-3">
            生成时间：{new Date().toLocaleString('zh-CN')}
          </p>
        </div>

        {/* 汇总信息 */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-6 mb-8">
          <div className="text-xl font-semibold mb-3">推荐概览</div>
          <div className="text-4xl font-bold">
            共找到 <span className="text-yellow-300">{data.recommendations.length}</span> 个匹配职位
          </div>
        </div>

        {/* 推荐列表 */}
        <div className="space-y-6">
          {data.recommendations.map((rec, index) => {
            const scoreColor = getMatchScoreColor(rec.匹配度评分)
            const scoreLabel = getMatchScoreLabel(rec.匹配度评分)

            return (
              <div
                key={index}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all"
              >
                {/* 卡片头部 */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-5">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {rec.公司名称}
                    </h2>
                    <h3 className="text-lg text-gray-700 mb-3">
                      {rec.岗位名称}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>📍 {rec.所在地产}</span>
                      <span>🏢 {rec.所属行业}</span>
                      <span>💼 {rec.学历}</span>
                      <span className="text-green-600 font-semibold">💰 {rec.薪资范围}</span>
                    </div>
                  </div>
                  <div className={`${scoreColor} px-4 py-2 rounded-full font-semibold text-center whitespace-nowrap`}>
                    <div className="text-2xl">{rec.匹配度评分}%</div>
                    <div className="text-xs mt-1">{scoreLabel}</div>
                  </div>
                </div>

                {/* 任职要求 */}
                <div className="mb-5">
                  <h4 className="text-base font-semibold text-gray-700 mb-3 pb-2 border-b-2 border-gray-200">
                    任职要求
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {rec.任职要求.map((req, reqIndex) => (
                      <span
                        key={reqIndex}
                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 其他需求 */}
                {rec.其他需求 && rec.其他需求.length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-base font-semibold text-gray-700 mb-3 pb-2 border-b-2 border-gray-200">
                      其他需求
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {rec.其他需求.map((req, reqIndex) => (
                        <span
                          key={reqIndex}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 匹配理由 */}
                <div>
                  <h4 className="text-base font-semibold text-gray-700 mb-3 pb-2 border-b-2 border-gray-200">
                    匹配理由
                  </h4>
                  <ul className="space-y-2">
                    {rec.匹配理由.map((reason, reasonIndex) => (
                      <li
                        key={reasonIndex}
                        className="bg-gray-50 border-l-4 border-blue-500 pl-4 py-2 rounded text-sm text-gray-700"
                      >
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* 报告底部 */}
        <div className="mt-12 pt-6 border-t-2 border-gray-200 text-center text-gray-500 text-sm">
          <p>本报告由智能招聘推荐系统生成</p>
          <p className="mt-1">祝您求职顺利，找到心仪的工作！</p>
        </div>
      </div>
    </div>
  )
}

export default RecommendationReport
