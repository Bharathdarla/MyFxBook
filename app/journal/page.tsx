"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { useApp } from "@/lib/AppProvider";
import { JournalEntry } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Plus, Trash2, Edit2, Smile } from "lucide-react";

const moodEmojis: Record<string, string> = {
  great: "😄",
  good: "🙂",
  neutral: "😐",
  bad: "😕",
  terrible: "😢",
};

interface JournalFormData {
  title: string;
  content: string;
  mood: "great" | "good" | "neutral" | "bad" | "terrible";
  lessons: string;
}

export default function JournalPage() {
  const { journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [formData, setFormData] = useState<JournalFormData>({
    title: "",
    content: "",
    mood: "neutral",
    lessons: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      alert("Please fill in title and content");
      return;
    }

    const lessonArray = formData.lessons
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (editingEntry) {
      updateJournalEntry(editingEntry.id, {
        title: formData.title,
        content: formData.content,
        mood: formData.mood,
        lessons: lessonArray,
        date: editingEntry.date,
      });
    } else {
      addJournalEntry({
        date: new Date(),
        title: formData.title,
        content: formData.content,
        mood: formData.mood,
        lessons: lessonArray,
      });
    }

    setFormData({
      title: "",
      content: "",
      mood: "neutral",
      lessons: "",
    });
    setEditingEntry(null);
    setShowForm(false);
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setFormData({
      title: entry.title,
      content: entry.content,
      mood: entry.mood,
      lessons: entry.lessons.join("\n"),
    });
    setShowForm(true);
  };

  const sortedEntries = [...journalEntries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      <Header currentPage="Journal" />

      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title and Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                Trading Journal
              </h1>
              <p className="text-muted">
                Document your trading thoughts and lessons learned
              </p>
            </div>
            <button
              onClick={() => {
                setEditingEntry(null);
                setFormData({
                  title: "",
                  content: "",
                  mood: "neutral",
                  lessons: "",
                });
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition w-full sm:w-auto justify-center sm:justify-start"
            >
              <Plus size={20} />
              New Entry
            </button>
          </div>

          {/* Journal Entries */}
          {sortedEntries.length === 0 ? (
            <div className="bg-card border border-card-border rounded-lg p-8 text-center">
              <p className="text-muted text-lg mb-4">No journal entries yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                <Plus size={20} />
                Write your first entry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-card border border-card-border rounded-lg p-6 hover:border-card-border/80 transition"
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">
                          {moodEmojis[entry.mood]}
                        </span>
                        <h3 className="text-xl font-bold">{entry.title}</h3>
                      </div>
                      <p className="text-sm text-muted">{formatDate(entry.date)}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(entry)}
                        className="p-2 hover:bg-card-border rounded transition"
                        title="Edit entry"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => deleteJournalEntry(entry.id)}
                        className="p-2 hover:bg-danger/20 hover:text-danger rounded transition"
                        title="Delete entry"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-gray-300 mb-4 whitespace-pre-wrap">
                    {entry.content}
                  </p>

                  {/* Lessons */}
                  {entry.lessons.length > 0 && (
                    <div className="border-t border-card-border pt-4">
                      <h4 className="font-semibold text-sm mb-3">
                        Key Lessons:
                      </h4>
                      <ul className="space-y-2">
                        {entry.lessons.map((lesson, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-gray-300"
                          >
                            <span className="text-primary mt-1">•</span>
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Mood Badge */}
                  <div className="mt-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary">
                      Mood: {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Journal Entry Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-card-border rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 p-6 border-b border-card-border bg-card flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                {editingEntry ? "Edit Entry" : "New Journal Entry"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Great day today"
                  required
                  className="w-full"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Content *
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Write about your trading day..."
                  rows={6}
                  required
                  className="w-full resize-none"
                />
              </div>

              {/* Mood */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  How are you feeling?
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(
                    [
                      "great",
                      "good",
                      "neutral",
                      "bad",
                      "terrible",
                    ] as const
                  ).map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setFormData({ ...formData, mood })}
                      className={`p-3 rounded-lg text-2xl transition ${
                        formData.mood === mood
                          ? "bg-primary/30 border border-primary"
                          : "bg-card-border hover:bg-card-border/80"
                      }`}
                    >
                      {moodEmojis[mood]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lessons */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Key Lessons (one per line)
                </label>
                <textarea
                  value={formData.lessons}
                  onChange={(e) =>
                    setFormData({ ...formData, lessons: e.target.value })
                  }
                  placeholder="What did you learn?&#10;Key insight 1&#10;Key insight 2"
                  rows={3}
                  className="w-full resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-lg transition"
                >
                  {editingEntry ? "Update" : "Save"} Entry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingEntry(null);
                  }}
                  className="flex-1 bg-card-border hover:bg-card-border/80 text-white font-semibold py-3 px-4 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
