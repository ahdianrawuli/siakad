import {
    _mappingProvince,
    _mappingCity,
    _mappingDistrict,
    _mappingVillage,
} from "../utils/mapping.utils";

type RegionMap = Record<number, { id: number; name: string }>;

const mappingCache = new Map<string, { id: number; name: string }>();

const mappingFunctions: Record<
    string,
    (id: string) => Promise<RegionMap | null>
> = {
    province: _mappingProvince,
    city: _mappingCity,
    district: _mappingDistrict,
    village: _mappingVillage,
};

export async function getRegionName(field: string, id: string): Promise<string | null> {
    if (!id || !mappingFunctions[field]) return null;

    const cacheKey = `${field}:${id}`;
    if (mappingCache.has(cacheKey)) return mappingCache.get(cacheKey)!.name;

    const res = await mappingFunctions[field](id);
    const first = res ? Object.values(res)[0] : null;

    if (first) mappingCache.set(cacheKey, first);

    return first?.name ?? null;
}