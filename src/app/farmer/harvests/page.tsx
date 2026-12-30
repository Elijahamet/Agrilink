"use client";

import React, { useState } from "react";
import {
  Camera,
  Minus,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { HarvestItem } from "@/data/agrilink";

type HarvestFilter = "All" | HarvestItem["status"];

const PRESET_PHOTOS = [
  { label: "Roma Tomatoes", src: "/assets/figma/628d8cd885e2527a.png" },
  { label: "Fresh Okra", src: "/images/fresh-okra.png" },
  { label: "Irish Potatoes", src: "/images/irish-potatoes.png" },
  { label: "Apem Plantains", src: "/assets/figma/4e76dfd0c275c45c.png" },
  { label: "Bell Peppers", src: "/images/bell-peppers.png" },
  { label: "Fresh Carrots", src: "/images/fresh-carrots.png" },
];

export default function FarmerHarvestsPage() {
  const {
    farmerHarvests,
    managedUsers,
    adjustHarvestStock,
    toggleHarvestPause,
    addFarmerHarvest,
    editFarmerHarvest,
  } = useAgrilink();

  const [filter, setFilter] = useState<HarvestFilter>("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] =
    useState<HarvestItem["category"]>("Vegetables");
  const [formGrade, setFormGrade] = useState("Grade A");
  const [formUnit, setFormUnit] = useState("Crate (25 kg)");
  const [formWeightKg, setFormWeightKg] = useState(25);
  const [formHub, setFormHub] = useState("Aburi Hub");
  const [formPrice, setFormPrice] = useState(140);
  const [formStock, setFormStock] = useState(25);
  const [formPickupSlot, setFormPickupSlot] = useState("Today, 15:00");
  const [formDescription, setFormDescription] = useState("");
  const [formImage, setFormImage] = useState("/assets/figma/628d8cd885e2527a.png");

  const primaryFarmer = managedUsers.find((u) => u.id === "u-farmer-1");
  const isVerifiedFarmer = primaryFarmer?.verified ?? true;

  const counts = {
    All: farmerHarvests.length,
    Live: farmerHarvests.filter((h) => h.status === "Live").length,
    "Low Stock": farmerHarvests.filter((h) => h.status === "Low Stock").length,
    Paused: farmerHarvests.filter((h) => h.status === "Paused").length,
  };

  const filtered = farmerHarvests.filter((h) => {
    const matchesFilter = filter === "All" || h.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      h.name.toLowerCase().includes(q) ||
      h.grade.toLowerCase().includes(q) ||
      h.hub.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const openCreateModal = () => {
    setEditingId(null);
    setFormName("");
    setFormCategory("Vegetables");
    setFormGrade("Grade A");
    setFormUnit("Crate (25 kg)");
    setFormWeightKg(25);
    setFormHub("Aburi Hub");
    setFormPrice(140);
    setFormStock(25);
    setFormPickupSlot("Today, 15:00");
    setFormDescription("");
    setFormImage("/assets/figma/628d8cd885e2527a.png");
    setModalOpen(true);
  };

  const openEditModal = (item: HarvestItem) => {
    setEditingId(item.id);
    setFormName(item.name);
    setFormCategory(item.category);
    setFormGrade(item.grade);
    setFormUnit(item.unitLabel);
    setFormWeightKg(item.weightKg);
    setFormHub(item.hub);
    setFormPrice(item.priceGhs);
    setFormStock(item.stock);
    setFormPickupSlot(item.pickupSlot);
    setFormDescription(item.description || "");
    setFormImage(item.image);
    setModalOpen(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingId) {
      editFarmerHarvest(editingId, {
        name: formName.trim(),
        category: formCategory,
        grade: formGrade.trim() || "Grade A",
        unitLabel: formUnit.trim() || `Crate (${formWeightKg} kg)`,
        weightKg: formWeightKg,
        hub: formHub,
        priceGhs: formPrice,
        stock: formStock,
        pickupSlot: formPickupSlot,
        pickupSlots: [formPickupSlot, "Tomorrow, 09:00"],
        description: formDescription.trim() || undefined,
        image: formImage,
      });
    } else {
      addFarmerHarvest({
        name: formName.trim(),
        category: formCategory,
        grade: formGrade.trim() || "Grade A",
        unitLabel: formUnit.trim() || `Crate (${formWeightKg} kg)`,
        unitPlural: formUnit.toLowerCase().includes("basket")
          ? "baskets"
          : formUnit.toLowerCase().includes("bunch")
          ? "bunches"
          : "crates",
        weightKg: formWeightKg,
        hub: formHub,
        priceGhs: formPrice,
        stock: formStock,
        status:
          formStock === 0 ? "Paused" : formStock <= 8 ? "Low Stock" : "Live",
        pickupSlot: formPickupSlot,
        pickupSlots: [formPickupSlot, "Tomorrow, 09:00"],
        description: formDescription.trim() || undefined,
        image: formImage,
      });
    }
    setModalOpen(false);
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
              Harvests
            </h1>
            {isVerifiedFarmer && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#00652c]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Verified Seller</span>
              </span>
            )}
          </div>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Publish standardized produce crates, upload harvest photos, adjust
            stock, or pause listings anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>Add harvest</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter harvests by status"
          className="flex flex-wrap gap-2"
        >
          {(["All", "Live", "Low Stock", "Paused"] as HarvestFilter[]).map(
            (status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? "bg-[#00652c] text-white"
                      : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
                  }`}
                >
                  {status} ({counts[status]})
                </button>
              );
            }
          )}
        </div>

        <label className="relative w-full sm:w-[256px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop or hub..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Color-Coded Harvest Cards */}
      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const surfaceClass =
            item.status === "Low Stock"
              ? "bg-[#c5430f] text-white"
              : item.status === "Paused"
              ? "bg-[#005223] text-white"
              : "bg-white text-[#1a1c19]";
          const subTextClass =
            item.status === "Live" ? "text-[#3f493f]" : "text-white/80";
          return (
            <article
              key={item.id}
              className={`flex flex-col justify-between overflow-hidden rounded-[24px] p-4 shadow-[0_4px_16px_rgba(13,34,22,0.06)] transition-transform duration-200 hover:-translate-y-1 sm:p-5 ${surfaceClass}`}
            >
              <div>
                <div className="relative h-[160px] w-full overflow-hidden rounded-[18px] bg-[#f4f4ef]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-full w-full object-cover ${
                      item.status === "Paused" ? "opacity-75 grayscale-[25%]" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-0.5 text-[11px] font-semibold shadow-xs ${
                      item.status === "Live"
                        ? "bg-[#c4edc6] text-[#1a1c19]"
                        : item.status === "Low Stock"
                        ? "bg-[#005223] text-white"
                        : "bg-white text-[#1a1c19]"
                    }`}
                  >
                    {item.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    aria-label={`Edit ${item.name}`}
                    className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/95 text-[#1a1c19] shadow-xs hover:bg-[#c4edc6]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-[19px] font-bold">
                      {item.name}
                    </h2>
                    <span
                      className={`shrink-0 font-mono-num text-[15px] font-semibold ${
                        item.status === "Live"
                          ? "text-[#00652c]"
                          : "text-[#c4edc6]"
                      }`}
                    >
                      GH₵ {item.priceGhs}
                    </span>
                  </div>
                  <p className={`mt-1 text-[12px] ${subTextClass}`}>
                    {item.grade} • {item.unitLabel} • {item.hub}
                  </p>
                  <p className={`mt-0.5 text-[11px] ${subTextClass}`}>
                    Pickup slot: {item.pickupSlot}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, -1)}
                    aria-label={`Decrease ${item.name} stock`}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#1a1c19] shadow-xs transition-transform active:scale-95"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[74px] text-center font-mono-num text-[12px] font-semibold">
                    {item.stock} {item.unitPlural}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, 1)}
                    aria-label={`Increase ${item.name} stock`}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#1a1c19] shadow-xs transition-transform active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleHarvestPause(item.id)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                    item.status === "Paused"
                      ? "bg-[#c4edc6] text-[#1a1c19] hover:bg-white"
                      : item.status === "Low Stock"
                      ? "bg-white text-[#1a1c19] hover:bg-[#c4edc6]"
                      : "bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#c4edc6]"
                  }`}
                >
                  {item.status === "Paused" ? "Resume" : "Pause"}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[92dvh] w-full max-w-[500px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                {editingId ? "Edit Harvest Listing" : "Add Harvest Listing"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {/* Photo Upload + Preview */}
              <div className="flex items-center gap-4 rounded-[16px] bg-[#f4f4ef] p-3">
                <img
                  src={formImage}
                  alt="Harvest preview"
                  className="size-16 shrink-0 rounded-[12px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#00652c] shadow-2xs hover:bg-[#e4f5ea]">
                    <Camera className="h-3.5 w-3.5" />
                    <span>Upload crop photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {PRESET_PHOTOS.slice(0, 4).map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setFormImage(p.src)}
                        className="rounded-full border border-[#becabc] bg-white px-2 py-0.5 text-[10px] font-medium text-[#3f493f] hover:border-[#00652c]"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Crop name</span>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Garden Eggs"
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Category</span>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as HarvestItem["category"])
                    }
                    className="rounded-[12px] border border-[#1a1c19] px-2.5 py-2 text-[13px]"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Plantains & Tubers">
                      Plantains &amp; Tubers
                    </option>
                    <option value="Leafy Greens">Leafy Greens</option>
                    <option value="Peppers & Spices">Peppers &amp; Spices</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Grade</span>
                  <input
                    type="text"
                    value={formGrade}
                    onChange={(e) => setFormGrade(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[13px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Unit label</span>
                  <input
                    type="text"
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[13px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Weight (kg)</span>
                  <input
                    type="number"
                    min={1}
                    value={formWeightKg}
                    onChange={(e) =>
                      setFormWeightKg(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[13px]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Hub</span>
                  <select
                    value={formHub}
                    onChange={(e) => setFormHub(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-2.5 py-2 text-[13px]"
                  >
                    <option>Aburi Hub</option>
                    <option>Nsawam Drop</option>
                    <option>Ejisu Hub</option>
                    <option>Farm Gate</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Price (GH₵)</span>
                  <input
                    type="number"
                    min={1}
                    value={formPrice}
                    onChange={(e) =>
                      setFormPrice(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Stock</span>
                  <input
                    type="number"
                    min={0}
                    value={formStock}
                    onChange={(e) =>
                      setFormStock(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Pickup slot</span>
                  <input
                    type="text"
                    value={formPickupSlot}
                    onChange={(e) => setFormPickupSlot(e.target.value)}
                    placeholder="Today, 15:00"
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[13px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">
                    Quality notes
                  </span>
                  <input
                    type="text"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Freshly sorted & crates ready"
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[13px]"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                {editingId ? "Update Harvest Listing" : "Save Harvest Listing"}
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
