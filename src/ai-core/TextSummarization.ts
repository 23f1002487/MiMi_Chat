import {SummaryResult} from '@/types';

export class TextSummarization {
  private isInitialized = false;
  private maxSummaryLength = 150;
  private minTextLength = 50;

  async initialize(): Promise<boolean> {
    try {
      console.log('Initializing text summarization models...');
      
      // Simulate model loading
      await new Promise(resolve => setTimeout(resolve, 800));
      
      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize text summarization:', error);
      return false;
    }
  }

  async summarize(text: string): Promise<SummaryResult | null> {
    if (!this.isInitialized) {
      throw new Error('Text summarization not initialized');
    }

    if (text.length < this.minTextLength) {
      return null;
    }

    try {
      // Extract key sentences
      const summary = this.extractiveSummarization(text);
      
      return {
        id: `summary_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        originalText: text,
        summary,
        confidence: this.calculateConfidence(text, summary),
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Text summarization failed:', error);
      return null;
    }
  }

  private extractiveSummarization(text: string): string {
    // Split text into sentences
    const sentences = text
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 10);

    if (sentences.length <= 2) {
      return text.substring(0, this.maxSummaryLength);
    }

    // Score sentences based on various factors
    const scoredSentences = sentences.map((sentence, index) => {
      let score = 0;
      
      // Position scoring (first and last sentences are important)
      if (index === 0 || index === sentences.length - 1) {
        score += 0.3;
      }
      
      // Length scoring (medium length sentences are preferred)
      const wordCount = sentence.split(' ').length;
      if (wordCount >= 10 && wordCount <= 25) {
        score += 0.2;
      }
      
      // Keyword scoring (presence of important words)
      const importantWords = this.extractKeywords(text);
      const wordsInSentence = sentence.toLowerCase().split(' ');
      const keywordMatches = importantWords.filter(word => 
        wordsInSentence.some(w => w.includes(word))
      ).length;
      score += (keywordMatches / importantWords.length) * 0.4;
      
      // Numerical data scoring
      if (/\d+/.test(sentence)) {
        score += 0.1;
      }
      
      return {sentence, score, index};
    });

    // Sort by score and select top sentences
    const topSentences = scoredSentences
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.max(2, Math.ceil(sentences.length / 3)))
      .sort((a, b) => a.index - b.index); // Restore original order

    let summary = topSentences.map(s => s.sentence).join('. ');
    
    // Ensure summary doesn't exceed max length
    if (summary.length > this.maxSummaryLength) {
      summary = summary.substring(0, this.maxSummaryLength - 3) + '...';
    }

    return summary;
  }

  private extractKeywords(text: string): string[] {
    // Simple keyword extraction
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
      'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
      'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these',
      'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
      'her', 'us', 'them'
    ]);

    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3 && !stopWords.has(word));

    // Count word frequency
    const wordFreq: {[key: string]: number} = {};
    words.forEach(word => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

    // Return top keywords
    return Object.entries(wordFreq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([word]) => word);
  }

  private calculateConfidence(originalText: string, summary: string): number {
    // Simple confidence calculation based on compression ratio and keyword preservation
    const compressionRatio = summary.length / originalText.length;
    const originalKeywords = new Set(this.extractKeywords(originalText));
    const summaryKeywords = new Set(this.extractKeywords(summary));
    
    const keywordPreservation = summaryKeywords.size / originalKeywords.size;
    
    // Good summary should have moderate compression with high keyword preservation
    let confidence = 0.5;
    
    if (compressionRatio >= 0.1 && compressionRatio <= 0.4) {
      confidence += 0.2;
    }
    
    confidence += keywordPreservation * 0.3;
    
    return Math.min(0.95, confidence);
  }

  async bulkSummarize(texts: string[]): Promise<SummaryResult[]> {
    const results: SummaryResult[] = [];
    
    for (const text of texts) {
      const summary = await this.summarize(text);
      if (summary) {
        results.push(summary);
      }
    }
    
    return results;
  }

  getOptimalSummaryLength(textLength: number): number {
    // Dynamic summary length based on original text length
    if (textLength < 200) return Math.floor(textLength * 0.5);
    if (textLength < 500) return Math.floor(textLength * 0.3);
    if (textLength < 1000) return Math.floor(textLength * 0.2);
    return this.maxSummaryLength;
  }
}