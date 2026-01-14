/**
 * Domain Card Component
 * 
 * @description Colorful domain card with product info for Intelligence Center
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import { productsData, foundersData } from './data';

export default function DomainCard({ domain }) {
    const [isExpanded, setIsExpanded] = useState(false);

    // Get products in this domain
    const domainProducts = productsData.filter(p => p.domainId === domain.id);

    // Get founders for this domain
    const domainFounders = foundersData.filter(f => domain.founders?.includes(f.id));

    return (
        <div
            className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${isExpanded ? 'col-span-2 row-span-2' : ''
                }`}
        >
            {/* Card */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`w-full text-left p-6 ${domain.bgLight} border-2 ${domain.borderColor} rounded-2xl group hover:shadow-lg transition-all`}
            >
                {/* Gradient Header */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${domain.color}`} />

                {/* Icon & Title */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <span className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center text-2xl shadow-lg`}>
                            {domain.icon}
                        </span>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">{domain.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${domain.status === 'active' ? 'bg-green-100 text-green-700' :
                                    domain.status === 'planning' ? 'bg-blue-100 text-blue-700' :
                                        'bg-yellow-100 text-yellow-700'
                                }`}>
                                {domain.status}
                            </span>
                        </div>
                    </div>
                    <svg
                        className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">{domain.description}</p>

                {/* Stats Row */}
                <div className="flex items-center gap-6 mb-4">
                    <div>
                        <p className="text-2xl font-bold text-gray-900">{domain.productCount}</p>
                        <p className="text-xs text-gray-500">Products</p>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                            <span>Progress</span>
                            <span className="font-medium">{domain.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className={`h-full rounded-full bg-gradient-to-r ${domain.color} transition-all duration-500`}
                                style={{ width: `${domain.progress}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Founders Avatars */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Founders:</span>
                    <div className="flex -space-x-2">
                        {domainFounders.map((founder) => (
                            <div
                                key={founder.id}
                                className={`w-7 h-7 rounded-full bg-gradient-to-r ${founder.color} flex items-center justify-center text-white text-xs font-bold border-2 border-white`}
                                title={founder.name}
                            >
                                {founder.name.split(' ').map(n => n[0]).join('')}
                            </div>
                        ))}
                    </div>
                </div>
            </button>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="mt-4 space-y-3 animate-fade-in">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                        Products in {domain.name}
                    </h4>
                    {domainProducts.map((product) => {
                        const productFounder = foundersData.find(f => f.id === product.founderId);
                        return (
                            <div
                                key={product.id}
                                className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h5 className="font-semibold text-gray-900">{product.name}</h5>
                                        <p className="text-sm text-gray-500">{product.description}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full ${product.status === 'active' ? 'bg-green-100 text-green-700' :
                                            product.status === 'on-hold' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-blue-100 text-blue-700'
                                        }`}>
                                        {product.status}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${productFounder?.color || 'from-gray-400 to-gray-500'} flex items-center justify-center text-white text-[10px] font-bold`}>
                                            {productFounder?.name.split(' ').map(n => n[0]).join('') || '?'}
                                        </div>
                                        <span className="text-xs text-gray-500">{productFounder?.name || 'Unassigned'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-20 bg-gray-200 rounded-full h-1.5">
                                            <div
                                                className={`h-full rounded-full ${product.progress >= 70 ? 'bg-green-500' :
                                                        product.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                style={{ width: `${product.progress}%` }}
                                            />
                                        </div>
                                        <span className="text-xs font-medium text-gray-600">{product.progress}%</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
