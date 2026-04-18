import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductListScreen from '../screens/ProductListScreen';
import CartScreen from '../screens/CartScreen';
import { useAppSelector } from '../redux/hooks';
import { Text } from 'react-native';

const stack = createNativeStackNavigator();
const tab = createBottomTabNavigator();

function ProductsStackNavigator() {
  return (
    <stack.Navigator>
      <stack.Screen name="ProductsList" component={ProductListScreen} />
    </stack.Navigator>
  );
}

function CartBadge() {
  const cartItems = useAppSelector(state => state.cart.items);
  const itemCount = cartItems.length;

  return itemCount > 0 ? (
    <Text
      style={{ color: 'red', fontWeight: 'bold', fontSize: 12, marginRight: 5 }}
    >
      ({itemCount})
    </Text>
  ) : null;
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: '#666',
        }}
      >
        <tab.Screen
          name="Shop"
          component={ProductsStackNavigator}
          options={{
            headerShown: false,
            tabBarLabel: 'Shop',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🛍️</Text>
            ),
          }}
        />
        <tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarLabel: () => <CartBadge />,
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🛒</Text>
            ),
          }}
        />
      </tab.Navigator>
    </NavigationContainer>
  );
}
