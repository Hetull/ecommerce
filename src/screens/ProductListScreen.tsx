import { useEffect, useState } from 'react';
import {
  Button,
  FlatList,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Product } from '../types';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';

export default function ProductListScreen() {
  const dispatch = useAppDispatch();
  const data = useAppSelector(state => state.products.data);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'low' | 'high' | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  // Get unique categories
  const categories = [...new Set(data.map((p: Product) => p.category))];

  let filtered = data.filter((i: Product) => {
    // Search filter
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase());

    // Category filter
    const matchesCategory = selectedCategory
      ? i.category === selectedCategory
      : true;

    // Price range filter
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Infinity;
    const matchesPrice = i.price >= min && i.price <= max;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sorting
  if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered.sort((a, b) => b.price - a.price);

  return (
    <View style={{ flex: 1 }}>
      {/* Filters Section - Scrollable */}
      <ScrollView
        style={{ paddingBottom: 10, maxHeight: '40%' }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search */}
        <TextInput
          placeholder="Search products..."
          value={search}
          onChangeText={setSearch}
          style={{ borderWidth: 1, margin: 10, padding: 8, borderRadius: 4 }}
        />

        {/* Sorting */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginBottom: 10,
          }}
        >
          <Button
            title={sort === 'low' ? '✓ Low-High' : 'Low-High'}
            onPress={() => setSort('low')}
          />
          <Button
            title={sort === 'high' ? '✓ High-Low' : 'High-Low'}
            onPress={() => setSort('high')}
          />
          <Button
            title={sort ? 'Clear Sort' : 'Sort'}
            onPress={() => setSort(null)}
          />
        </View>

        {/* Category Filter */}
        <Text
          style={{
            fontWeight: 'bold',
            marginHorizontal: 10,
            marginBottom: 10,
            fontSize: 14,
          }}
        >
          Categories:
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: 10, marginBottom: 15 }}
          contentContainerStyle={{ gap: 8 }}
        >
          <View
            style={{
              backgroundColor:
                selectedCategory === null ? '#2196F3' : '#f0f0f0',
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 20,
              marginRight: 4,
            }}
          >
            <Text
              style={{
                color: selectedCategory === null ? 'white' : '#333',
                fontWeight: selectedCategory === null ? 'bold' : 'normal',
              }}
              onPress={() => setSelectedCategory(null)}
            >
              All
            </Text>
          </View>
          {categories.map((cat: any) => (
            <View
              key={cat}
              style={{
                backgroundColor:
                  selectedCategory === cat ? '#2196F3' : '#f0f0f0',
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  color: selectedCategory === cat ? 'white' : '#333',
                  fontWeight: selectedCategory === cat ? 'bold' : 'normal',
                }}
                onPress={() => setSelectedCategory(cat)}
              >
                {cat}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Price Range Filter */}
        <View style={{ marginHorizontal: 10, marginBottom: 10 }}>
          <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
            Price Range:
          </Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TextInput
              placeholder="Min"
              value={minPrice}
              onChangeText={setMinPrice}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                borderWidth: 1,
                padding: 8,
                borderRadius: 4,
              }}
            />
            <TextInput
              placeholder="Max"
              value={maxPrice}
              onChangeText={setMaxPrice}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                borderWidth: 1,
                padding: 8,
                borderRadius: 4,
              }}
            />
            <Button
              title="Clear"
              onPress={() => {
                setMinPrice('');
                setMaxPrice('');
              }}
            />
          </View>
        </View>
      </ScrollView>

      {/* Product Grid - Takes remaining space */}
      <FlatList
        data={filtered}
        keyExtractor={i => i.id.toString()}
        numColumns={2}
        renderItem={({ item }) => <ProductCard item={item} />}
        ListEmptyComponent={
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text>No products found</Text>
          </View>
        }
      />
    </View>
  );
}
