"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import type { Property } from "@/lib/api-service"

interface AIPropertyMatcherProps {
  properties: Property[]
}

interface BudgetOption {
  value: string
  label: string
  min: number
  max: number
}

interface PropertyMatch {
  property: Property
  score: number
  reasons: string[]
}

const budgetOptions: BudgetOption[] = [
  { value: "under-50", label: "Under ₹50 Lakhs", min: 0, max: 5_000_000 },
  { value: "50-100", label: "₹50 Lakhs - ₹1 Crore", min: 5_000_000, max: 10_000_000 },
  { value: "100-200", label: "₹1 - ₹2 Crores", min: 10_000_000, max: 20_000_000 },
  { value: "above-200", label: "Above ₹2 Crores", min: 20_000_000, max: Number.POSITIVE_INFINITY },
]

const typeLabels: Record<Property["type"], string> = {
  flat: "Apartment / Flat",
  commercial: "Commercial",
  duplex: "Duplex",
  land: "Land",
  villa: "Villa",
}

function formatPrice(price: number) {
  if (price >= 10_000_000) return `₹${(price / 10_000_000).toFixed(2)} Cr`
  if (price >= 100_000) return `₹${(price / 100_000).toFixed(2)} L`
  return `₹${price.toLocaleString("en-IN")}`
}

function getBudgetScore(price: number, budget: BudgetOption) {
  if (price >= budget.min && price <= budget.max) return 100
  if (price < budget.min && budget.min > 0 && price >= budget.min * 0.9) return 70
  if (price > budget.max && Number.isFinite(budget.max) && price <= budget.max * 1.15) return 65
  return 0
}

export default function AIPropertyMatcher({ properties }: AIPropertyMatcherProps) {
  const [budget, setBudget] = useState("")
  const [type, setType] = useState<Property["type"] | "">("")
  const [bedrooms, setBedrooms] = useState("")
  const [location, setLocation] = useState("")
  const [matches, setMatches] = useState<PropertyMatch[] | null>(null)

  const hasPreference = Boolean(budget || type || bedrooms || location.trim())

  function findMatches(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const selectedBudget = budgetOptions.find((option) => option.value === budget)
    const searchLocation = location.trim().toLocaleLowerCase()
    const requestedBedrooms = Number(bedrooms)

    const rankedProperties = properties
      .filter((property) => property.status === "active")
      .map((property) => {
        const price = Number(property.price)
        const criteria: { weight: number; score: number; reason: string }[] = []

        if (selectedBudget) {
          const score = Number.isFinite(price) ? getBudgetScore(price, selectedBudget) : 0
          criteria.push({ weight: 45, score, reason: "Budget match" })
        }

        if (type) {
          const score = property.type === type ? 100 : 0
          criteria.push({ weight: 25, score, reason: "Property type match" })
        }

        if (requestedBedrooms > 0) {
          const availableBedrooms = Number(property.bedrooms)
          const score =
            availableBedrooms >= requestedBedrooms
              ? 100
              : availableBedrooms === requestedBedrooms - 1
                ? 50
                : 0
          criteria.push({ weight: 15, score, reason: "Bedrooms match" })
        }

        if (searchLocation) {
          const propertyLocation = `${property.location} ${property.address || ""}`.toLocaleLowerCase()
          const score = propertyLocation.includes(searchLocation) ? 100 : 0
          criteria.push({ weight: 15, score, reason: "Location match" })
        }

        const totalWeight = criteria.reduce((total, criterion) => total + criterion.weight, 0)
        const score = Math.round(
          criteria.reduce((total, criterion) => total + criterion.score * criterion.weight, 0) /
            totalWeight,
        )
        const reasons = criteria
          .filter((criterion) => criterion.score === 100)
          .map((criterion) => criterion.reason)

        return { property, score, reasons }
      })
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score || Number(b.property.is_featured) - Number(a.property.is_featured))
      .slice(0, 3)

    setMatches(rankedProperties)
  }

  return (
    <section className="mb-10 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/10 p-6 md:p-8">
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-xl bg-primary p-3 text-primary-foreground">
          <Sparkles aria-hidden="true" size={22} />
        </div>
        <div>
          <h2 className="text-xl font-bold md:text-2xl">AI Smart Property Matcher</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Share what you&apos;re looking for and get properties ranked by how well they match.
          </p>
        </div>
      </div>

      <form onSubmit={findMatches} className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Budget
          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className="h-11 rounded-lg border border-input bg-background px-3"
          >
            <option value="">Any budget</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Property type
          <select
            value={type}
            onChange={(event) => setType(event.target.value as Property["type"] | "")}
            className="h-11 rounded-lg border border-input bg-background px-3"
          >
            <option value="">Any type</option>
            {Object.entries(typeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Minimum bedrooms
          <select
            value={bedrooms}
            onChange={(event) => setBedrooms(event.target.value)}
            className="h-11 rounded-lg border border-input bg-background px-3"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4].map((count) => (
              <option key={count} value={count}>
                {count}+ bedrooms
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Preferred location
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="e.g. Pune"
            className="h-11 rounded-lg border border-input bg-background px-3"
          />
        </label>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={!hasPreference}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles aria-hidden="true" size={16} />
            Find my match
          </button>
        </div>
      </form>

      {matches !== null && (
        <div className="mt-6 border-t border-primary/15 pt-5" aria-live="polite">
          <h3 className="mb-3 font-semibold">
            {matches.length ? "Your top matches" : "No close matches found"}
          </h3>
          {matches.length ? (
            <div className="grid gap-3 md:grid-cols-3">
              {matches.map(({ property, score, reasons }) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.id}`}
                  className="group rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary"
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="font-semibold group-hover:text-primary">{property.title}</h4>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                      {score}% match
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{property.location}</p>
                  <p className="mt-2 font-bold">{formatPrice(Number(property.price))}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {reasons.length ? reasons.join(" · ") : "Closest available match"}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    View details <ArrowRight aria-hidden="true" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Try changing your budget or other preferences and search again.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
