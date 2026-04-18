import { Button, Image, Text, View } from 'react-native';
import { useAppDispatch } from '../redux/hooks';
import { Product } from '../types';
import { addToCart } from '../redux/slices/cartSlice';

export default function ProductCard({ item }: { item: Product }) {
  const dispatch = useAppDispatch();

  return (
    <View
      style={{
        flex: 1,
        margin: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        overflow: 'hidden',
      }}
    >
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: item.image }}
          style={{ height: 150, width: '100%' }}
        />
        {item.discount && (
          <View
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'red',
              borderRadius: 4,
              paddingHorizontal: 6,
              paddingVertical: 2,
            }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 12 }}>
              {item.discount}% OFF
            </Text>
          </View>
        )}
      </View>
      <View style={{ padding: 8 }}>
        <Text numberOfLines={2} style={{ fontWeight: 'bold', marginBottom: 4 }}>
          {item.title}
        </Text>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>
          {item.category}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <Text style={{ color: 'green', fontWeight: 'bold', fontSize: 14 }}>
            Rs.{item.price}
          </Text>
        </View>
        <Button title="Add to Cart" onPress={() => dispatch(addToCart(item))} />
      </View>
    </View>
  );
}
