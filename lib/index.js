import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "钓组搭配";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "rig_pick",
    description: "钓组搭配：按参数返回钓鱼实战方案。",
    parameters: {"target":{"type":"string","description":"目标鱼（鲫鱼/鲤鱼/草鱼/鲢鳙/黑鱼/翘嘴），默认鲫鱼"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const target = a.target || "鲫鱼";
  const rows = {
    "鲫鱼": { rod: "3.6-4.5m 鲫鱼竿（软调）", line: "主线 0.8-1.0 + 子线 0.4-0.6", hook: "袖钩 3-5 号", float: "吃铅 1.0-1.8g 细尾漂" },
    "鲤鱼": { rod: "4.5-6.3m 鲤竿（硬调）", line: "主线 2.0-3.0 + 子线 1.2-2.0", hook: "伊势尼 5-8 号", float: "吃铅 2.5-4g 大漂" },
    "草鱼": { rod: "5.4-7.2m 综合竿", line: "主线 3.0-4.0 + 子线 2.0-3.0", hook: "新关东 2-4 号", float: "吃铅 3-5g" },
    "鲢鳙": { rod: "5.4-6.3m 硬调竿", line: "主线 3.0-4.0 + 子线 2.5-3.5", hook: "新关东 3-5 号", float: "大肚漂吃铅 4-6g" },
    "黑鱼": { rod: "雷强竿（MH以上）", line: "PE 4-6 号", hook: "雷蛙钩", float: "无需浮漂（看走线）" },
    "翘嘴": { rod: "路亚竿 L-ML", line: "PE 1.0-1.5 + 前导碳线", hook: "曲柄钩/米诺三本钩", float: "路亚无需浮漂" },
  };
  const r = rows[target] || rows["鲫鱼"];
  return { output: { target, rod: r.rod, line: r.line, hook: r.hook, float: r.float, note: "线组搭配原则：主线>子线（断子保主线）；鱼小线细、鱼大线粗。" } };
})(args),
  }));
}

export { apply, inject, name };
