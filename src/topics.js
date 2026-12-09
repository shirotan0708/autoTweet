// 投稿する話題のカテゴリと出現確率(重み)。
// AI・エンジニアの知識発信に、時事ネタ(Web検索)を織り交ぜる。
// 同じ切り口に偏らないよう、AI内でも複数の角度を用意している。
export const TOPICS = [
  {
    id: "ai-tools",
    weight: 10,
    label: "色々なAIツール・サービスの使い方や特徴",
    guidance:
      "Claude, ChatGPT, Gemini, Copilot, Perplexity, Midjourneyなど様々なAIツール・サービスについて、" +
      "実際に使ってみた感想、それぞれの得意不得意、使い分け、便利な使い方Tipsなどから" +
      "1つの切り口を選んで書く。特定の1つのAIに偏りすぎないようにする。",
  },
  {
    id: "ai-dev",
    weight: 10,
    label: "AIを使った開発・仕事の実務ナレッジ",
    guidance:
      "AIコーディングツール(Claude Code, Cursor, Copilotなど)を使った開発体験、" +
      "プロンプトの工夫、AIとのペアプロで学んだこと、ハマったこと・失敗談、" +
      "業務での活用シーンなどから1つの切り口を選んで書く。",
  },
  {
    id: "engineering",
    weight: 5,
    label: "エンジニアリング・コードに関する実務ナレッジ",
    guidance:
      "設計、リファクタリング、命名、テスト、コードレビュー、レガシーコードとの付き合い方、" +
      "パフォーマンスチューニング、デバッグで学んだことなど、AIに限らないエンジニアとしての" +
      "実体験・気づき・失敗談から1つの切り口を選んで書く。",
  },
  {
    id: "web-industry",
    weight: 5,
    label: "Web業界の技術トレンド・仕事にまつわる話",
    guidance:
      "フロントエンド/バックエンドの技術トレンド、フレームワークやインフラの動き、" +
      "個人事業主から法人化した経営者・エンジニアとしての案件・働き方、Web業界特有の商習慣や現場あるあるなどから" +
      "1つの切り口を選んで書く。具体的な日付や未確定の情報を断定的に書かない。",
  },
  {
    id: "db-knowledge",
    weight: 5,
    label: "データベース・SQLに関する知識",
    guidance:
      "テーブル設計、正規化、インデックス、クエリチューニング、N+1問題、トランザクション、" +
      "マイグレーション、RDB/NoSQLの使い分けなど、DBまわりで実務でハマったこと・学んだことから" +
      "1つの切り口を選んで書く。",
  },
  {
    id: "claude-code-plugins",
    weight: 3,
    label: "Claude Code公式プラグイン紹介",
    // guidanceは実際の投稿時にプラグイン1件分の情報で上書きされる(postTweet.js参照)。
    guidance:
      "Claude Codeの公式プラグイン一覧(https://github.com/anthropics/claude-code/tree/main/plugins)から" +
      "1つのプラグインを取り上げて、何ができるか・使うと何が嬉しいかを簡潔に紹介する。",
  },
  {
    id: "ai-trend",
    weight: 20,
    useWebSearch: true,
    label: "AI・生成AI業界のトレンドや新しい動き",
    guidance:
      "Web検索で直近1週間ほどのAI・生成AI業界のニュース(モデルのアップデート、新サービス、エージェント、規制など)を1つ選び、" +
      "開発者でない人にも伝わる言葉で、一経営者・一ユーザーとして感じたこと・所感を交えて書く。検索で確認できた事実だけを書き、未確認の情報は書かない。",
  },
  {
    id: "ai-basics",
    weight: 7,
    label: "AIに関する豆知識・基礎的なナレッジ",
    guidance:
      "生成AIの仕組み、LLMの特性や限界、プロンプトエンジニアリングの考え方、" +
      "AIとの付き合い方などについて、実体験を交えたちょっとした気づき・豆知識として" +
      "1つの切り口を選んで書く。",
  },
  {
    id: "it-news",
    weight: 35,
    useWebSearch: true,
    label: "IT・テック関連の時事ネタ",
    guidance:
      "Web検索で直近数日〜1週間ほどのIT・テック関連のニュースを1つ選ぶ。" +
      "AIサービス、スマホ・PC・ガジェット、大手IT企業の動き、アプリ・SNS、サイバーセキュリティ、" +
      "クラウド・通信、テクノロジーと働き方の話題など幅広く扱う。" +
      "開発者向けの細かい技術話(コード・フレームワーク等)は避け、エンジニアでなくても伝わる言葉で書く。" +
      "経営者・一人のITユーザーとしての所感やツッコミを交えて書く。" +
      "検索で確認できた事実だけを書き、未確認の情報は書かない。政治的な論争や特定の個人・企業への批判は避ける。",
  },
];

export function pickTopic(random = Math.random) {
  const total = TOPICS.reduce((sum, t) => sum + t.weight, 0);
  let r = random() * total;
  for (const topic of TOPICS) {
    if (r < topic.weight) return topic;
    r -= topic.weight;
  }
  return TOPICS[0];
}
