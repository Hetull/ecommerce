import { Button, FlatList, Image, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { removeFromCart, updateQty } from '../redux/slices/cartSlice';

export default function CartScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);

  const total = items.reduce(
    (sum: number, i: { price: number; qty: number }) => sum + i.price * i.qty,
    0,
  );

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>
          Your cart is empty
        </Text>
        <Button
          title="Continue Shopping"
          onPress={() => navigation.navigate('Shop')}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={items}
        keyExtractor={i => i.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              padding: 10,
              borderBottomWidth: 1,
              borderBottomColor: '#eee',
              marginBottom: 10,
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 80, height: 80, marginRight: 10 }}
            />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={{ fontWeight: 'bold' }}>
                {item.title}
              </Text>
              <Text style={{ color: 'green', fontWeight: 'bold' }}>
                Rs.{item.price}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 8,
                }}
              >
                <Button
                  title="-"
                  onPress={() =>
                    dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))
                  }
                />
                <Text style={{ marginHorizontal: 10, fontWeight: 'bold' }}>
                  {item.qty}
                </Text>
                <Button
                  title="+"
                  onPress={() =>
                    dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))
                  }
                />
                <Button
                  title="Remove"
                  color="red"
                  onPress={() => dispatch(removeFromCart(item.id))}
                />
              </View>
            </View>
          </View>
        )}
      />

      <View
        style={{
          borderTopWidth: 2,
          borderTopColor: '#333',
          paddingTop: 15,
          paddingBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
          Total: Rs.{total.toFixed(2)}
        </Text>
        <Button
          title="Checkout"
          onPress={() => navigation.navigate('Checkout')}
          color="green"
        />
      </View>
    </View>
  );
}
