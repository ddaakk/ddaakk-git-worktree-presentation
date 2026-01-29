"use client";

import { useState, useEffect, useCallback, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Home, Grid, FileText, PanelLeftClose, PanelLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface PresentationProps {
  slides: ReactNode[];
  markdown?: string;
}

export function Presentation({ slides, markdown }: PresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [showMarkdown, setShowMarkdown] = useState(true);
  const totalSlides = slides.length;

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlide(index);
      setShowOverview(false);
    }
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setShowOverview(!showOverview);
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        setShowMarkdown(!showMarkdown);
      } else if (e.key >= "1" && e.key <= "9") {
        const num = parseInt(e.key) - 1;
        if (num < totalSlides) {
          goToSlide(num);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide, totalSlides, showOverview, showMarkdown]);

  const progress = ((currentSlide + 1) / totalSlides) * 100;

  if (showOverview) {
    return (
      <div className="h-screen w-screen bg-slate-100 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">슬라이드 개요</h2>
            <Button
              variant="outline"
              onClick={() => setShowOverview(false)}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> 돌아가기
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`aspect-video rounded-lg overflow-hidden border-2 transition-all hover:scale-105 hover:shadow-lg ${
                  index === currentSlide
                    ? "border-orange-500 shadow-md"
                    : "border-slate-200"
                }`}
              >
                <div className="w-full h-full transform scale-[0.25] origin-top-left" style={{ width: '400%', height: '400%' }}>
                  {slide}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex bg-white overflow-hidden">
      {/* Markdown Sidebar */}
      <div
        className={`h-full bg-slate-50 border-r border-slate-200 transition-all duration-300 flex flex-col ${
          showMarkdown ? "w-[450px]" : "w-0"
        }`}
      >
        {showMarkdown && (
          <>
            <div className="h-14 border-b border-slate-200 flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-slate-600" />
                <span className="font-semibold text-slate-800">원본 마크다운</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMarkdown(false)}
              >
                <PanelLeftClose className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <article className="prose prose-sm prose-slate max-w-none prose-headings:text-slate-800 prose-h1:text-2xl prose-h1:border-b prose-h1:pb-2 prose-h2:text-xl prose-h3:text-lg prose-p:text-slate-600 prose-code:bg-slate-800 prose-code:text-green-400 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto prose-img:rounded-lg prose-img:shadow-md prose-a:text-blue-600 prose-ul:text-slate-600 prose-li:text-slate-600">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    img: ({ src, alt }) => {
                      const imgSrc = typeof src === "string" && src.startsWith("image") ? `/images/${src}` : src;
                      return (
                        <img
                          src={imgSrc}
                          alt={alt || ""}
                          className="max-w-full h-auto rounded-lg shadow-md"
                        />
                      );
                    },
                  }}
                >
                  {markdown || "마크다운 콘텐츠가 없습니다."}
                </ReactMarkdown>
              </article>
            </div>
          </>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Main slide area */}
        <div className="flex-1 relative overflow-hidden">
          {slides[currentSlide]}
        </div>

        {/* Navigation bar */}
        <div className="h-16 bg-slate-50 border-t border-slate-200 flex items-center px-6 gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowMarkdown(!showMarkdown)}
            className={showMarkdown ? "bg-slate-200" : ""}
            title="마크다운 보기 (M)"
          >
            {showMarkdown ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
          </Button>

          <div className="w-px h-6 bg-slate-300" />

          <Button
            variant="ghost"
            size="icon"
            onClick={() => goToSlide(0)}
            disabled={currentSlide === 0}
          >
            <Home className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex-1 flex items-center gap-4">
            <Progress value={progress} className="flex-1 h-2" />
            <span className="text-sm text-slate-600 font-medium min-w-[60px] text-right">
              {currentSlide + 1} / {totalSlides}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowOverview(true)}
          >
            <Grid className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
