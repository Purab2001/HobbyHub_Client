import React from 'react';
import { FaSearch } from 'react-icons/fa';
import { CATEGORIES } from '../../constants/categories';

const GroupFilters = ({ filters }) => (
    <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <label className="input w-full sm:flex-1">
            <FaSearch className="opacity-60" aria-hidden="true" />
            <input
                type="search"
                aria-label="Search groups"
                placeholder="Search by name or place"
                maxLength={100}
                value={filters.searchText}
                onChange={(e) => filters.setSearchText(e.target.value)}
            />
        </label>
        <select
            aria-label="Filter by category"
            className="select w-full sm:w-56"
            value={filters.category}
            onChange={(e) => filters.setCategory(e.target.value)}
        >
            <option value="">All categories</option>
            {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
    </div>
);

export default GroupFilters;
