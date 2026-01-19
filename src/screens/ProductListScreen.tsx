import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { productApi, Product } from '../api/products';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterChips from '../components/FilterChips';
import Icon from 'react-native-vector-icons/Ionicons';

function ProductListScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  
  const [availableBrands, setAvailableBrands] = useState<string[]>([]);
  
  const categoryFilters = ['beauty', 'fragrances', 'groceries', 'furniture'];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
   
    if (products.length > 0) {
      let productsToFilter = products;
      
      
      if (selectedCategory) {
        productsToFilter = products.filter(
          p => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );
      }
      
      const brands = Array.from(
        new Set(productsToFilter.map(p => p.brand).filter(Boolean))
      );
      setAvailableBrands(brands.sort());
      
      if (selectedCategory) {
        setSelectedBrands(prev => 
          prev.filter(brand => brands.includes(brand))
        );
      }
    }
  }, [products, selectedCategory]);

  useEffect(() => {
    applyFilters();
  }, [products, searchQuery, selectedBrands, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productApi.getAllProducts(30);
      setProducts(response.products);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

   
    if (searchQuery.trim()) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

   
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((p) =>
        selectedBrands.includes(p.brand)
      );
    }

   
    if (selectedCategory) {
      filtered = filtered.filter((p) =>
        p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    setFilteredProducts(filtered);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const selectCategory = (category: string) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
    setShowCategoryDropdown(false);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedCategory('');
  };

  const handleProductPress = (product: Product) => {
    Alert.alert(
      product.title, 
      `Price: $${product.price}\nBrand: ${product.brand}\nRating: ${product.rating}/5\n\n${product.description}`
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4DB6AC" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>         
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/images/logoflex.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <View style={styles.searchRow}>
              <View style={styles.searchContainer}>
                <SearchBar
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              <TouchableOpacity
                style={styles.categoryButton}
                onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
              >
                <Text style={styles.categoryButtonText} numberOfLines={1}>
                  {selectedCategory || 'Category'}
                </Text>
                <Icon
                  name={showCategoryDropdown ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#2C4A5E"
                />
              </TouchableOpacity>
            </View>

            {showCategoryDropdown && (
              <View style={styles.dropdown}>
                {categoryFilters.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.dropdownItem,
                      selectedCategory === cat && styles.dropdownItemSelected,
                    ]}
                    onPress={() => selectCategory(cat)}
                  >
                    <Text style={styles.dropdownText}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

           
            {(selectedBrands.length > 0 || selectedCategory || searchQuery) && (
              <View style={styles.activeFiltersContainer}>
                <Text style={styles.activeFiltersText}>
                  {filteredProducts.length} products found
                </Text>
                <TouchableOpacity onPress={clearFilters}>
                  <Text style={styles.clearFiltersText}>Clear all</Text>
                </TouchableOpacity>
              </View>
            )}

            
            {availableBrands.length > 0 && (
              <View>
                <FilterChips
                  filters={availableBrands}
                  selectedFilters={selectedBrands}
                  onToggleFilter={toggleBrand}
                />
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={handleProductPress} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="search-outline" size={64} color="#B0BEC5" />
            <Text style={styles.emptyText}>No products found</Text>
            {(searchQuery || selectedBrands.length > 0 || selectedCategory) && (
              <TouchableOpacity 
                style={styles.clearButton}
                onPress={clearFilters}
              >
                <Text style={styles.clearButtonText}>Clear Filters</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C4A5E',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2C4A5E',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 180,
    height: 100,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  searchContainer: {
    flex: 1,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 120,
    maxWidth: 140,
  },
  categoryButtonText: {
    fontSize: 12,
    color: '#2C4A5E',
    marginRight: 4,
    flex: 1,
    textTransform: 'capitalize',
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dropdownItemSelected: {
    backgroundColor: '#E8F5F4',
  },
  dropdownText: {
    fontSize: 14,
    color: '#2C4A5E',
    textTransform: 'capitalize',
  },
  activeFiltersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  activeFiltersText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },
  clearFiltersText: {
    color: '#4DB6AC',
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#B0BEC5',
    marginTop: 16,
    marginBottom: 20,
  },
  clearButton: {
    backgroundColor: '#4DB6AC',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProductListScreen;