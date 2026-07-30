"use client";

import { useState } from "react";

const initialForm = {
  name: "",
  phone: "",
  brand: "",
  model: "",
  problem: "",
  date: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("error");
        setMessage(result.error || "Щось пішло не так. Спробуйте ще раз.");
        return;
      }

      setStatus("success");
      setMessage("Заявка успішно надіслана. Ми зателефонуємо вам найближчим часом.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setMessage("Сервіс тимчасово недоступний. Спробуйте пізніше.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-gray-800 bg-[#111111] p-8 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)]"
    >
      <p className="text-sm uppercase tracking-[0.32em] text-red-500">Форма заявки</p>
      <h3 className="mt-4 text-3xl font-bold text-white">Залиште заявку</h3>
      <p className="mt-3 text-gray-400">Ми обробимо ваше звернення та зв’яжемося в робочий час.</p>

      <div className="mt-8 space-y-4">
        {[
          { label: "Ім’я", name: "name", type: "text", placeholder: "Ваше ім’я" },
          { label: "Телефон", name: "phone", type: "tel", placeholder: "+38 (0xx) xxx xx xx" },
          { label: "Марка авто", name: "brand", type: "text", placeholder: "Toyota" },
          { label: "Модель авто", name: "model", type: "text", placeholder: "Camry" },
        ].map((field) => (
          <label key={field.name} className="block text-sm text-gray-300">
            <span className="mb-2 block font-medium text-white">{field.label}</span>
            <input
              value={form[field.name as keyof typeof form]}
              onChange={handleChange}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              required
              className="w-full rounded-3xl border border-gray-700 bg-black/80 px-4 py-4 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            />
          </label>
        ))}

        <label className="block text-sm text-gray-300">
          <span className="mb-2 block font-medium text-white">Опис проблеми</span>
          <textarea
            value={form.problem}
            onChange={handleChange}
            name="problem"
            rows={4}
            placeholder="Наприклад, постійний шум або проблеми зі стартом"
            required
            className="w-full rounded-3xl border border-gray-700 bg-black/80 px-4 py-4 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
          />
        </label>

        <label className="block text-sm text-gray-300">
          <span className="mb-2 block font-medium text-white">Зручна дата</span>
          <input
            value={form.date}
            onChange={handleChange}
            name="date"
            type="date"
            required
            className="w-full rounded-3xl border border-gray-700 bg-black/80 px-4 py-4 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-red-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Надсилаємо..." : "Надіслати заявку"}
      </button>

      {message ? (
        <p className={`mt-4 text-sm ${status === "success" ? "text-emerald-400" : "text-red-400"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
