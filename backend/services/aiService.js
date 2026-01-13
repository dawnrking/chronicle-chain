import OpenAI from 'openai';

/**
 * AI服务 - 用于审核和完善用户提交的历史内容
 */
class AIService {
  constructor() {
    this.client = null;
    this.model = process.env.AI_MODEL || 'gpt-4';
  }

  initialize() {
    if (!process.env.OPENAI_API_KEY) {
      console.warn('⚠️ OPENAI_API_KEY 未设置，AI功能将使用模拟模式');
      return;
    }

    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.AI_BASE_URL || 'https://api.openai.com/v1'
    });
  }

  /**
   * 审核用户提交的历史内容
   */
  async reviewContent(content, dynasty, eventTitle) {
    if (!this.client) {
      return this.mockReview(content);
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `你是一位专业的中国历史学家和审核专家。你的任务是审核用户提交的历史内容，判断其准确性和价值。

审核标准：
1. 历史准确性：内容是否符合已知的历史记载
2. 学术价值：内容是否有助于完善历史记录
3. 原创性：内容是否提供了新的见解或补充
4. 可信度：内容来源是否可靠

请以JSON格式返回审核结果：
{
  "approved": true/false,
  "score": 0-100,
  "accuracy": "准确/部分准确/存疑/错误",
  "feedback": "详细反馈",
  "suggestions": ["改进建议1", "改进建议2"],
  "rarity": "common/uncommon/rare/epic/legendary"
}`
          },
          {
            role: 'user',
            content: `请审核以下关于${dynasty}时期"${eventTitle}"的历史内容：

${content}`
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('AI审核失败:', error);
      return this.mockReview(content);
    }
  }

  /**
   * 使用AI完善历史内容
   */
  async enhanceContent(content, dynasty, eventTitle) {
    if (!this.client) {
      return this.mockEnhance(content);
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `你是一位专业的中国历史学家。你的任务是帮助完善和补充用户提交的历史内容，使其更加准确、详细和有学术价值。

请在保持原意的基础上：
1. 补充相关的历史背景
2. 添加具体的时间、地点、人物信息
3. 引用相关的历史典籍
4. 纠正可能的错误
5. 增加有趣的历史细节

以JSON格式返回：
{
  "enhancedContent": "完善后的内容",
  "addedInfo": ["补充信息1", "补充信息2"],
  "references": ["参考典籍1", "参考典籍2"],
  "relatedEvents": ["相关事件1", "相关事件2"]
}`
          },
          {
            role: 'user',
            content: `请完善以下关于${dynasty}时期"${eventTitle}"的历史内容：

${content}`
          }
        ],
        temperature: 0.7,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('AI完善失败:', error);
      return this.mockEnhance(content);
    }
  }

  /**
   * 生成历史问答题目
   */
  async generateQuiz(dynasty, topic) {
    if (!this.client) {
      return this.mockQuiz(dynasty, topic);
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `你是一位中国历史教育专家。请根据给定的朝代和主题生成有趣的历史问答题目。

以JSON格式返回：
{
  "questions": [
    {
      "question": "问题内容",
      "options": ["选项A", "选项B", "选项C", "选项D"],
      "answer": 0,
      "explanation": "答案解释",
      "difficulty": "easy/medium/hard"
    }
  ]
}`
          },
          {
            role: 'user',
            content: `请为${dynasty}的${topic}主题生成3道历史问答题目。`
          }
        ],
        temperature: 0.8,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('生成问答失败:', error);
      return this.mockQuiz(dynasty, topic);
    }
  }

  // 模拟审核（无API时使用）
  mockReview(content) {
    const wordCount = content.length;
    const score = Math.min(100, 50 + wordCount / 10);
    
    return {
      approved: wordCount > 50,
      score: Math.round(score),
      accuracy: wordCount > 100 ? "部分准确" : "存疑",
      feedback: "内容已收到，感谢您的贡献！（模拟审核模式）",
      suggestions: ["可以补充更多具体细节", "建议引用历史典籍"],
      rarity: score > 80 ? "rare" : score > 60 ? "uncommon" : "common"
    };
  }

  // 模拟完善（无API时使用）
  mockEnhance(content) {
    return {
      enhancedContent: content + "\n\n【AI补充】这是一段重要的历史记载，对于理解当时的社会背景具有重要意义。",
      addedInfo: ["补充了历史背景信息", "增加了时代特征描述"],
      references: ["《史记》", "《资治通鉴》"],
      relatedEvents: ["相关历史事件"]
    };
  }

  // 模拟问答（无API时使用）
  mockQuiz(dynasty, topic) {
    return {
      questions: [
        {
          question: `${dynasty}时期，以下哪个事件最具有代表性？`,
          options: ["选项A", "选项B", "选项C", "选项D"],
          answer: 0,
          explanation: "这是一道关于历史的基础题目。",
          difficulty: "easy"
        }
      ]
    };
  }
}

export const aiService = new AIService();
