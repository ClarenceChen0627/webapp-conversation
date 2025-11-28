import React, { useMemo, useState } from 'react'
import s from './style.module.css'
import {
  BuildingOffice2Icon,
  MapPinIcon,
  CurrencyYenIcon,
  AcademicCapIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline'

interface MatchReportProps {
  data: { jobs: Record<string, any>[] }
}

const JobCard: React.FC<{ job: Record<string, any>, index: number }> = ({ job, index }) => {
  const [expanded, setExpanded] = useState(index === 0)

  const parsedData = useMemo(() => {
    const result: any = {}
    Object.keys(job).forEach((key) => {
      if (key.includes('匹配度评分')) { result.score = job[key] }
      else if (key.includes('公司')) { result.company = job[key] }
      else if (key.includes('岗位名称')) { result.position = job[key] }
      else if (key.includes('所属行业')) { result.industry = job[key] }
      else if (key.includes('任职要求')) { result.requirements = job[key] }
      else if (key.includes('学历')) { result.education = job[key] }
      else if (key.includes('所在地')) { result.location = job[key] }
      else if (key.includes('薪资范围')) { result.salary = job[key] }
      else if (key.includes('匹配理由')) { result.reason = job[key] }
    })
    return result
  }, [job])

  const getScoreBgColor = (score: number) => {
    if (score >= 80) { return 'bg-green-50 text-green-700 border-green-100' }
    if (score >= 60) { return 'bg-yellow-50 text-yellow-700 border-yellow-100' }
    return 'bg-red-50 text-red-700 border-red-100'
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) { return 'text-green-600' }
    if (score >= 60) { return 'text-yellow-600' }
    return 'text-red-600'
  }

  const getHeaderGradient = (score: number) => {
    // Keeping a consistent professional blue header, but could be dynamic
    return 'from-blue-600 to-blue-800'
  }

  return (
    <div className={`rounded-xl border border-gray-200 bg-white overflow-hidden ${s.reportContainer} mb-4 last:mb-0 transition-all duration-200 hover:shadow-md`}>
      {/* Header */}
      <div className={`bg-gradient-to-r ${getHeaderGradient(parsedData.score)} p-4 text-white`}>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold truncate leading-snug">{parsedData.position || '岗位匹配报告'}</h2>
              <span className="bg-white/20 px-2 py-0.5 rounded text-xs whitespace-nowrap flex-shrink-0">
                No.{index + 1}
              </span>
            </div>

            <div className="flex items-center gap-2 opacity-90 text-xs sm:text-sm">
              <BuildingOffice2Icon className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium truncate">{parsedData.company || '未知公司'}</span>
              {parsedData.industry && (
                <span className="bg-white/20 px-2 py-0.5 rounded text-xs ml-1 whitespace-nowrap hidden sm:inline-block">
                  {parsedData.industry}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-center bg-white/10 rounded-lg p-2 backdrop-blur-sm flex-shrink-0 min-w-[60px]">
            <div className="text-[10px] opacity-80 mb-0.5">匹配度</div>
            <div className={`text-xl font-bold ${getScoreColor(parsedData.score)} bg-white/95 px-1.5 py-0.5 rounded shadow-sm leading-none`}>
              {parsedData.score}<span className="text-[10px] font-normal text-gray-500 ml-0.5">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Info Grid */}
      <div className="grid grid-cols-3 gap-2 p-3 border-b border-gray-100 bg-gray-50/50" onClick={() => setExpanded(!expanded)}>
        <div className="flex flex-col gap-0.5 cursor-pointer">
          <div className="flex items-center gap-1 text-gray-500 text-[10px]">
            <CurrencyYenIcon className="w-3.5 h-3.5" />
            薪资范围
          </div>
          <div className="font-semibold text-gray-900 text-sm truncate" title={parsedData.salary}>{parsedData.salary || '面议'}</div>
        </div>
        <div className="flex flex-col gap-0.5 cursor-pointer">
          <div className="flex items-center gap-1 text-gray-500 text-[10px]">
            <MapPinIcon className="w-3.5 h-3.5" />
            工作地点
          </div>
          <div className="font-semibold text-gray-900 text-sm truncate" title={parsedData.location}>{parsedData.location || '未知'}</div>
        </div>
        <div className="flex flex-col gap-0.5 cursor-pointer">
          <div className="flex items-center gap-1 text-gray-500 text-[10px]">
            <AcademicCapIcon className="w-3.5 h-3.5" />
            学历要求
          </div>
          <div className="font-semibold text-gray-900 text-sm truncate" title={parsedData.education}>{parsedData.education || '不限'}</div>
        </div>
      </div>

      {/* Toggle Details */}
      <div
        className="px-3 py-2 bg-white border-b border-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors group"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="text-xs font-medium text-gray-400 group-hover:text-gray-600 flex items-center gap-1 transition-colors">
          {expanded ? '收起详情' : '查看详情'}
          {expanded ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
        </span>
      </div>

      {/* Detailed Analysis */}
      {expanded && (
        <div className="p-4 space-y-5 animate-in slide-in-from-top-2 duration-200">
          {/* Match Analysis */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider flex items-center gap-1.5">
              <div className="w-1 h-3 bg-blue-600 rounded-full"></div>
              匹配分析
            </h3>
            <div className={`p-3 rounded-lg border ${getScoreBgColor(parsedData.score)}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {parsedData.reason}
              </p>
            </div>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider flex items-center gap-1.5">
              <div className="w-1 h-3 bg-purple-600 rounded-full"></div>
              岗位要求
            </h3>
            <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 leading-relaxed">
              {Array.isArray(parsedData.requirements)
                ? (
                  <ul className="space-y-1.5">
                    {parsedData.requirements.map((req: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        <span className="flex-1">{req}</span>
                      </li>
                    ))}
                  </ul>
                )
                : (
                  <p className="whitespace-pre-wrap">{parsedData.requirements}</p>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const MatchReport: React.FC<MatchReportProps> = ({ data }) => {
  if (!data?.jobs?.length) { return null }

  return (
    <div className="w-full max-w-3xl mx-auto py-2">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-gray-700 font-bold text-base flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          匹配报告
        </h2>
        <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full border border-gray-200">
          共 {data.jobs.length} 个职位
        </span>
      </div>
      <div className="space-y-3">
        {data.jobs.map((job, index) => (
          <JobCard key={index} job={job} index={index} />
        ))}
      </div>
    </div>
  )
}

export default MatchReport
