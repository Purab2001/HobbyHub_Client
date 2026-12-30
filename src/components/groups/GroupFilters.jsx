import React from 'react';
import { FiSearch, FiChevronDown } from 'react-icons/fi';
import { CATEGORIES } from '../../constants/categories';

const GroupFilters = ({ filters }) => (
    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto md:justify-end">
        <div className="relative md:w-64 lg:w-80 w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-base-content/50">
                <FiSearch className="h-5 w-5" />
            </span>
            <input
                type="search"
                aria-label="Search groups"
                placeholder="Search groups..."
                maxLength={100}
                className="w-full pl-11 pr-4 py-2 border border-base-content/20 rounded-md"
                value={filters.searchText}
                onChange={(e) => filters.setSearchText(e.target.value)}
            />
        </div>
        <div className="relative md:w-56 w-full">
            <select
                aria-label="Filter by category"
                className="w-full px-4 py-2 bg-base-100 border border-base-content/20 rounded-md appearance-none"
                value={filters.category}
                onChange={(e) => filters.setCategory(e.target.value)}
            >
                <option value="">All Categories</option>
                {CATEGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                <FiChevronDown className="h-5 w-5 text-base-content/50" />
            </div>
        </div>
    </div>
);

export default GroupFilters;
