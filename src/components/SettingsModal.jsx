import React, { useState } from 'react';
import { X, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp, DEFAULT_SETTINGS } from '../state';
import { PRESETS, listModelDetails, chatCompletion } from '../lib/aiClient';
import BackupSection from './BackupSection';

const Field = ({ label, id, children, hint }) => (
  <div className="space-y-1">
    <label htmlFor={id} className="block text-xs font-semibold text-slate-700">
      {label}
    </label>
    {children}
    {hint && <p className="text-[11px] text-slate-400">{hint}</p>}
  </div>
);

const inputCls = 'w-full h-10 px-3 rounded-xl border-2 border-brand-200 bg-slate-50 text-sm focus:outline-none focus:border-brand-500';

export default function SettingsModal({ page = false }) {
  const { settings, setSettings, setShowSettings, aiMemory, setAiMemory, aiSessionId } = useApp();
  const [d, setD] = useState({ ...DEFAULT_SETTINGS, ...settings });
  const [mem, setMem] = useState(aiMemory || '');
  const [models, setModels] = useState([]);
  const [modelFilter, setModelFilter] = useState('');
  const [status, setStatus] = useState(null); // {ok, msg}
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const set = (k, v) => {
    setSaved(false);
    setD((p) => ({ ...p, [k]: v }));
  };

  const pickPreset = (id) => {
    const p = PRESETS.find((x) => x.id === id);
    setD((prev) => ({
      ...prev,
      preset: id,
      baseUrl: p.baseUrl || prev.baseUrl,
      model: p.model || prev.model,
      sttModel: p.sttModel ?? prev.sttModel
    }));
    setModels([]);
    setModelFilter('');
    setStatus(null);
  };

  const loadModels = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const list = await listModelDetails({ baseUrl: d.baseUrl, apiKey: d.apiKey });
      setModels(list);
      setStatus({ ok: true, msg: `Tìm thấy ${list.length} model` });
    } catch (e) {
      setStatus({ ok: false, msg: e.message.includes('Failed to fetch') ? 'Không kết nối được (sai URL hoặc nhà cung cấp chặn gọi từ trình duyệt - CORS)' : e.message });
    } finally {
      setBusy(false);
    }
  };

  const test = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const out = await chatCompletion({
        baseUrl: d.baseUrl,
        apiKey: d.apiKey,
        model: d.model,
        sessionId: aiSessionId,
        messages: [{ role: 'user', content: 'Trả lời đúng 2 chữ: 你好' }]
      });
      setStatus({ ok: true, msg: `Kết nối tốt. AI trả lời: ${out.slice(0, 40)}` });
    } catch (e) {
      setStatus({ ok: false, msg: e.message.includes('Failed to fetch') ? 'Không kết nối được (sai URL hoặc bị chặn CORS)' : e.message });
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    setSettings(d);
    if (mem.trim() !== (aiMemory || '').trim()) setAiMemory(mem.trim());
    setShowSettings(false);
    if (page) setSaved(true);
  };

  const q = modelFilter.trim().toLowerCase();
  const filteredModels = q ? models.filter((m) => `${m.id} ${m.name || ''}`.toLowerCase().includes(q)) : models;
  const modelLabel = (m) =>
    `${m.name && m.name !== m.id ? `${m.name} — ${m.id}` : m.id}${m.id.endsWith(':free') ? ' (miễn phí)' : ''}`;

  const body = (
    <>
        <p className="text-[11px] text-slate-500 bg-slate-50 rounded-lg p-2">
          Dùng được mọi AI theo chuẩn OpenAI (<code>/chat/completions</code>): Command Code, OpenAI, Groq, Gemini, OpenRouter, DeepSeek, Ollama,
          hoặc AI agent riêng của bạn. Key chỉ lưu trên máy này.
        </p>

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={d.freeAi !== false} onChange={(e) => set('freeAi', e.target.checked)} className="w-5 h-5 mt-0.5 accent-brand-600" />
          <span>
            Dùng AI miễn phí khi chưa nhập API
            <span className="block text-[11px] text-slate-500">
              Dịch vụ công khai Pollinations, khoảng 45 giây 1 câu. Câu bạn nói được gửi tới họ, đừng nói chuyện riêng tư. Tắt đi thì chỉ dùng câu mẫu trong máy.
            </span>
          </span>
        </label>

        <Field label="Nhà cung cấp" id="preset">
          <select id="preset" className={inputCls} value={d.preset} onChange={(e) => pickPreset(e.target.value)}>
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        {d.preset === 'commandcode' && (
          <p className="text-[11px] text-slate-500 bg-slate-50 rounded-lg p-2">
            Command Code: dán API key tạo trong Studio. App tự gửi <code>CommandCode-Session-Id</code> cho từng cuộc trò chuyện
            (bấm “Mới” để tạo mã mới) và tự dùng <code>/messages</code> cho model Claude.
          </p>
        )}
        <Field label="Base URL" id="baseUrl" hint="Ví dụ: https://api.commandcode.ai/provider/v1 — app tự gọi {Base URL}/chat/completions">
          <input id="baseUrl" className={inputCls} value={d.baseUrl} onChange={(e) => set('baseUrl', e.target.value)} placeholder="https://.../v1" />
        </Field>
        <Field label="API Key" id="apiKey" hint="Key chỉ lưu trên máy này. Để trống nếu chạy AI trên máy (Ollama) hoặc proxy không cần key.">
          <input id="apiKey" type="password" autoComplete="off" className={inputCls} value={d.apiKey} onChange={(e) => set('apiKey', e.target.value)} placeholder="sk-..." />
        </Field>
        <Field label="Model" id="model" hint="Gõ tên model, hoặc bấm “Tải danh sách model” rồi chọn. Model Claude của Command Code tự dùng /messages.">
          <input id="model" list="model-list" className={inputCls} value={d.model} onChange={(e) => set('model', e.target.value)} placeholder="tên model" />
          <datalist id="model-list">
            {models.map((m) => (
              <option key={m.id} value={m.id} />
            ))}
          </datalist>
        </Field>
        <div className="flex gap-2">
          <button type="button" onClick={loadModels} disabled={busy} className="flex-1 py-2 rounded-xl bg-slate-100 text-xs font-semibold">
            Tải danh sách model
          </button>
          <button type="button" onClick={test} disabled={busy} className="flex-1 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold flex items-center justify-center gap-1">
            {busy && <RefreshCw className="w-3 h-3 animate-spin" />} Kiểm tra kết nối
          </button>
        </div>
        {models.length > 0 && (
          <div className="space-y-1.5 rounded-xl border-2 border-brand-200 bg-slate-50 p-2">
            <input
              aria-label="Lọc model"
              className="w-full h-9 px-3 rounded-lg border border-brand-200 bg-card text-sm focus:outline-none focus:border-brand-500"
              placeholder={`Lọc ${models.length} model...`}
              value={modelFilter}
              onChange={(e) => setModelFilter(e.target.value)}
            />
            <select
              aria-label="Chọn model từ danh sách"
              className={inputCls}
              value={filteredModels.some((m) => m.id === d.model) ? d.model : ''}
              onChange={(e) => e.target.value && set('model', e.target.value)}
            >
              <option value="">Chọn model ({filteredModels.length}/{models.length})</option>
              {filteredModels.map((m) => (
                <option key={m.id} value={m.id}>
                  {modelLabel(m)}
                </option>
              ))}
            </select>
          </div>
        )}
        {status && (
          <p className={`text-xs flex items-start gap-1 ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>
            {status.ok ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 shrink-0" />} {status.msg}
          </p>
        )}

        <hr />
        <h3 className="text-xs font-bold text-slate-800">Nhận giọng nói</h3>
        <Field label="Cách nhận giọng" id="sttPrefer" hint="Safari/iPhone không có nhận giọng sẵn: chọn Whisper và nhập model bên dưới.">
          <select id="sttPrefer" className={inputCls} value={d.sttPrefer} onChange={(e) => set('sttPrefer', e.target.value)}>
            <option value="auto">Tự động (trình duyệt, thiếu thì dùng Whisper)</option>
            <option value="whisper">Luôn dùng Whisper qua API</option>
          </select>
        </Field>
        <Field label="Model Whisper" id="sttModel" hint="Groq: whisper-large-v3 · OpenAI: whisper-1. Để trống nếu không dùng.">
          <input id="sttModel" className={inputCls} value={d.sttModel} onChange={(e) => set('sttModel', e.target.value)} />
        </Field>
        <Field label="Base URL Whisper (tùy chọn)" id="sttBaseUrl" hint="Để trống = dùng chung Base URL ở trên.">
          <input id="sttBaseUrl" className={inputCls} value={d.sttBaseUrl} onChange={(e) => set('sttBaseUrl', e.target.value)} />
        </Field>
        <Field label="API Key Whisper (tùy chọn)" id="sttApiKey">
          <input id="sttApiKey" type="password" className={inputCls} value={d.sttApiKey} onChange={(e) => set('sttApiKey', e.target.value)} />
        </Field>

        <hr />
        <h3 className="text-xs font-bold text-slate-800">Hiển thị & học</h3>
        <Field label="Pinyin" id="pinyinMode">
          <select id="pinyinMode" className={inputCls} value={d.pinyinMode} onChange={(e) => set('pinyinMode', e.target.value)}>
            <option value="all">Hiện trên mọi chữ</option>
            <option value="new">Chỉ hiện trên chữ mới</option>
            <option value="none">Ẩn hết (luyện đọc chữ)</option>
          </select>
        </Field>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={!!d.longListen} onChange={(e) => set('longListen', e.target.checked)} className="w-4 h-4 accent-brand-600" /> Nghe lâu hơn (không ngắt khi bạn ngừng giữa câu)
        </label>
        {d.longListen && (
          <Field label={`Chờ im lặng: ${d.silenceSec} giây rồi mới dừng`} id="silenceSec" hint="Bấm lại nút mic để dừng ngay. Với Whisper, mic luôn ghi đến khi bạn bấm dừng.">
            <input id="silenceSec" type="range" min="2" max="15" step="1" value={d.silenceSec} onChange={(e) => set('silenceSec', Number(e.target.value))} className="w-full" />
          </Field>
        )}
        <Field label={`Tốc độ đọc: ${d.rate}`} id="rate">
          <input id="rate" type="range" min="0.5" max="1.2" step="0.05" value={d.rate} onChange={(e) => set('rate', Number(e.target.value))} className="w-full" />
        </Field>
        {[
          ['showVi', 'Hiện nghĩa tiếng Việt dưới câu AI'],
          ['autoSpeak', 'Tự đọc to câu trả lời của AI'],
          ['autoTopicPack', 'Tự mở bộ từ mới theo chủ đề đang nói'],
          ['autoHomework', 'Tự giao bài tập về nhà khi online']
        ].map(([k, label]) => (
          <label key={k} className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={!!d[k]} onChange={(e) => set(k, e.target.checked)} className="w-4 h-4 accent-brand-600" /> {label}
          </label>
        ))}

        <hr />
        <Field label="AI nhớ về bạn" id="aiMemory" hint="AI tự ghi sau mỗi 6 câu bạn nói, để hỏi han đúng chuyện của bạn. Sửa hoặc xoá tùy ý.">
          <textarea id="aiMemory" rows={3} value={mem} onChange={(e) => setMem(e.target.value)} className="w-full px-3 py-2 rounded-xl border-2 border-brand-200 bg-slate-50 text-sm" placeholder="(chưa có)" />
        </Field>

        <hr />
        <BackupSection />

        <button type="button" onClick={save} className="w-full min-h-12 rounded-2xl clay-brand font-bold">
          Lưu
        </button>
        {saved && (
          <p role="status" className="text-center text-sm font-semibold text-go-700">
            Đã lưu.
          </p>
        )}
    </>
  );

  if (page) return <div className="card p-4 space-y-3">{body}</div>;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center" onClick={() => setShowSettings(false)}>
      <div
        role="dialog"
        aria-label="Cài đặt"
        onClick={(e) => e.stopPropagation()}
        className="bg-card w-full max-w-md rounded-t-3xl sm:rounded-3xl p-4 space-y-3 max-h-[92dvh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Cài đặt AI & giọng nói</h2>
          <button type="button" aria-label="Đóng" onClick={() => setShowSettings(false)} className="w-11 h-11 grid place-items-center rounded-xl bg-slate-100">
            <X className="w-4 h-4" />
          </button>
        </div>
        {body}
      </div>
    </div>
  );
}
