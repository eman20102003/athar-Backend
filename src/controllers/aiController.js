import openai from "../config/openai.js";
import Book from "../models/Book.js";
import ChatHistory from "../models/ChatHistory.js";

export const chatWithAI = async (req, res) => {
  try {
    const { question, bookId, currentPage } = req.body;

    if (!question) {
      return res.status(400).json({ success: false, message: "السؤال مطلوب" });
    }

    let systemPrompt;
    let book = null;

    if (bookId) {
      book = await Book.findById(bookId);
      if (!book) {
        return res.status(404).json({ success: false, message: "الكتاب غير موجود" });
      }

      systemPrompt = `
أنت مساعد ذكاء اصطناعي داخل تطبيق قراءة كتب اسمه Athar.
تساعد القارئ في فهم كتاب بعنوان "${book.title}" للمؤلف ${book.author}.
${currentPage ? `القارئ حاليًا في الصفحة رقم ${currentPage}.` : ""}
أجب بشكل مختصر وواضح وباللغة العربية.
لا تختلق معلومات عن محتوى الكتاب لست متأكدًا منها.
`;
    } else {
      systemPrompt = `
أنت "أثر"، المساعد العام لمنصة مكتبة رقمية اسمها أثر.
تساعد المستخدمين على فهم كيفية استخدام الموقع: تصفح الكتب، الشراء، القراءة، إضافة الملاحظات والإشارات المرجعية والتظليل، والمفضلة.
أجب بإيجاز ووضوح وباللغة العربية. لو سؤال المستخدم عن محتوى كتاب معين، وضح له أن عليه فتح الكتاب أولاً لسؤالك عنه تحديدًا.
`;
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question },
      ],
      temperature: 0.5,
    });

    const answer = completion.choices[0].message.content;

    const suggestions = bookId
      ? ["لخص هذا الفصل", "اشرح هذه الفكرة بمثال", "اعطني أسئلة مراجعة"]
      : ["كيف أشتري كتابًا؟", "كيف أتابع من حيث توقفت؟", "كيف أضيف كتابًا للمفضلة؟"];

    if (bookId) {
      await ChatHistory.create({ user: req.user._id, book: bookId, currentPage, question, answer });
    }

    res.json({ success: true, answer, suggestions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const { bookId } = req.params;

    const history = await ChatHistory.find({
      user: req.user._id,
      book: bookId,
    }).sort({ createdAt: 1 });

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};