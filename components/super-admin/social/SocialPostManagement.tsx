"use client";

import { useMemo, useState } from "react";
import { SocialPostFilters } from "@/components/super-admin/social/SocialPostFilters";
import { SocialPostStats } from "@/components/super-admin/social/SocialPostStats";
import { SocialPostsTable } from "@/components/super-admin/social/SocialPostsTable";
import {
  SUPER_ADMIN_COMMUNITY_POSTS,
  SUPER_ADMIN_POST_SUMMARY,
  SUPER_ADMIN_POSTS_PAGE_SIZE,
} from "@/lib/constants/super-admin-posts";
import type {
  SuperAdminPostDateRange,
  SuperAdminPostStatusFilter,
} from "@/lib/types/super-admin-posts";

function isWithinLastSevenDays(isoDate: string) {
  const postDate = new Date(isoDate);
  const reference = new Date("2023-10-25T12:00:00Z");
  const cutoff = new Date(reference);
  cutoff.setDate(cutoff.getDate() - 7);
  return postDate >= cutoff && postDate <= reference;
}

export function SocialPostManagement() {
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState<SuperAdminPostDateRange>("last_7_days");
  const [status, setStatus] = useState<SuperAdminPostStatusFilter>("all");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return SUPER_ADMIN_COMMUNITY_POSTS.filter((post) => {
      const matchesSearch =
        !query ||
        post.userName.toLowerCase().includes(query) ||
        post.userHandle.toLowerCase().includes(query) ||
        post.id.toLowerCase().includes(query) ||
        post.contentPreview.toLowerCase().includes(query);

      const matchesStatus = status === "all" || post.status === status;

      const matchesDate =
        dateRange === "custom" || isWithinLastSevenDays(post.timestamp);

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [search, dateRange, status]);

  const paginatedPosts = useMemo(() => {
    const start = (page - 1) * SUPER_ADMIN_POSTS_PAGE_SIZE;
    return filteredPosts.slice(start, start + SUPER_ADMIN_POSTS_PAGE_SIZE);
  }, [filteredPosts, page]);

  const displayTotal =
    filteredPosts.length === SUPER_ADMIN_COMMUNITY_POSTS.length
      ? SUPER_ADMIN_POST_SUMMARY.totalEntries
      : filteredPosts.length;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleDateRangeChange(value: SuperAdminPostDateRange) {
    setDateRange(value);
    setPage(1);
  }

  function handleStatusChange(value: SuperAdminPostStatusFilter) {
    setStatus(value);
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white md:text-4xl">
            Community Post Management
          </h1>
          <p className="mt-3 flex items-center gap-2 text-sm text-ll-text-muted">
            <span className="h-2 w-2 rounded-full bg-ll-primary" aria-hidden />
            {SUPER_ADMIN_POST_SUMMARY.liveMonitoringLabel}
          </p>
        </div>
        <SocialPostStats />
      </div>

      <SocialPostFilters
        search={search}
        dateRange={dateRange}
        status={status}
        onSearchChange={handleSearchChange}
        onDateRangeChange={handleDateRangeChange}
        onStatusChange={handleStatusChange}
      />

      <SocialPostsTable
        posts={paginatedPosts}
        totalCount={displayTotal}
        page={page}
        pageSize={SUPER_ADMIN_POSTS_PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
