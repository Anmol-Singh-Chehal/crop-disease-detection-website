import React from "react";
import { Search, ArrowUpDown, Filter } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";

export default function SearchFilterBar({
  search,
  setSearch,
  filter,
  setFilter,
  sort,
  setSort,
}) {
  return (
    <section className="rounded-2xl border border-primary/15 bg-background p-5 shadow-md">

      <div className="flex flex-col gap-4">

        {/* Search */}

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <Input
            placeholder="Search by disease..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-11"
          />

        </div>


        <div className="flex sm:flex-col md:flex-row gap-4">
          <div className="flex gap-2 items-center justify-center w-full">

            <div className="outline-1 p-1.5 rounded-md outline-primary">
              <Filter size={16} className="text-primary"/>
            </div>

            <Select value={filter} onValueChange={setFilter}>

              <SelectTrigger className="w-full text-primary cursor-pointer">

                <div className="flex items-center gap-2">

                  <SelectValue />

                </div>

              </SelectTrigger>

              <SelectContent className={"bg-background-body-2/60   backdrop-blur-xl shadow-2xl ring-primary text-primary"}>

                <SelectItem value="all">
                  All Diseases
                </SelectItem>
                
                <SelectItem value="Healthy">
                  Healthy
                </SelectItem>

                <SelectItem value="Rust">
                  Rust
                </SelectItem>

                <SelectItem value="Curvulararia">
                  Curvulararia
                </SelectItem>

                <SelectItem value="Stripe">
                  Stripe
                </SelectItem>

                <SelectItem value="Helminthosporiosis">
                  Helminthosporiosis
                </SelectItem>

                <SelectItem value="Abiotic Disease">
                  Abiotic Disease
                </SelectItem>

              </SelectContent>

            </Select>

          </div>


          <div className="flex gap-2 items-center justify-center w-full">

            <div className="outline-1 p-1.5 rounded-md outline-primary">
              <ArrowUpDown size={16} className="text-primary"/>
            </div>

            <Select value={sort} onValueChange={setSort}>

              <SelectTrigger className="w-full text-primary cursor-pointer">

                <div className="flex items-center gap-2">

                  <SelectValue />

                </div>

              </SelectTrigger>

              <SelectContent className={"bg-background-body-2/60   backdrop-blur-xl shadow-2xl ring-primary text-primary"}>

                <SelectItem value="Newest First">
                  Newest First
                </SelectItem>

                <SelectItem value="Oldest First">
                  Oldest First
                </SelectItem>

                <SelectItem value="Highest Confidence">
                  Highest Confidence
                </SelectItem>

              </SelectContent>

            </Select>

          </div>
        </div>

      </div>

    </section>
  );
}