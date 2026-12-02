import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import type { MetricPattern } from '../../data/testMetrics12Patterns';

interface CodeViewerProps {
  metric: MetricPattern;
}

type CodeTab = 'react' | 'html';

export function CodeViewer({ metric }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const codeContent = activeTab === 'react' ? metric.reactSnippet : metric.htmlSnippet;
  const lineCount = codeContent.split('\n').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = codeContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-t border-[#E5E8EB] bg-[#191F28] text-white xl:h-screen xl:w-[430px] xl:border-l xl:border-t-0">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#60A5FA]" />
          <div>
            <div className="text-[13px] font-bold">
              {metric.index}. {metric.titleKo} 코드 스니펫
            </div>
            <div className="text-[11px] text-[#9CA3AF]">외부 차트 라이브러리 없음 · 복사 즉시 실행</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${
            copied
              ? 'bg-[#10B981] text-white'
              : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              복사 완료
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              코드 복사
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#131820] px-4 py-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11.5px] font-bold transition ${
              activeTab === 'react'
                ? 'bg-[#263140] text-white'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#60A5FA]" />
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11.5px] font-bold transition ${
              activeTab === 'html'
                ? 'bg-[#263140] text-white'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#FBBF24]" />
            순수 HTML + CSS + JS
          </button>
        </div>

        <span className="text-[11px] font-medium text-[#6B7684] tabular-nums">{lineCount} lines</span>
      </div>

      {/* Code body */}
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-[12px] leading-[1.6] text-[#E5E7EB]">
          <code className="font-mono">{codeContent}</code>
        </pre>
      </div>

      {/* Footer tip */}
      <div className="border-t border-white/10 bg-[#131820] px-4 py-2.5 text-[11px] text-[#9CA3AF]">
        <strong className="text-[#E5E7EB]">Tip:</strong> 사내 Wiki, Notion 임베드, QA 결과 대시보드에
        그대로 붙여넣어 사용할 수 있습니다.
      </div>
    </aside>
  );
}
