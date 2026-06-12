import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import tailwind from '@tailwind';
import { CheckOutButton, Topbar } from '@Component';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { ProductCart } from '../../Component/ProductCart';
import { decrementAction, incrementAction } from '@actions/userActions';
import { useDispatch, useSelector } from 'react-redux';
import { BagColor } from '../../assets/icons';
import { get_CheckBranch } from '@remote/userRemote';
import PermissionModal from '../../workers/Permission';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { acquireGPSPermission, errorBox, getLocationCoords, isBranchOpen } from '../../workers/utils';
import { saveBranchction, saveLocationAction } from '@actions/appActions';

export default function ViewAllScreen() {
  const route = useRoute();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const CartState = useSelector((state: any) => state.user.cart);
  const Branch = useSelector((state: any) => state.app.branch);
  const [permission, setPermission] = useState(false);

  //   console.log('CartStateCartStateCartState', CartState);
  const totalQuantity = CartState.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0,
  );
  const proceedWithLocation = async () => {
    const permission = await acquireGPSPermission();
    if (permission?.status) {
      const locationCoords = await getLocationCoords();
      if (locationCoords) {
        dispatch(saveLocationAction(locationCoords));
        const CheckBranch = await get_CheckBranch({
          latitude: locationCoords.latitude,
          longitude: locationCoords.longitude,
        });
        if (CheckBranch?.branch) {
          dispatch(saveBranchction(CheckBranch.branch));
        }
      } else {
        await fetchDefaultBranch();
      }
    } else {
      await fetchDefaultBranch();
    }
  };

  const fetchDefaultBranch = async () => {
    const CheckBranch = await get_CheckBranch({
      latitude: '0.0',
      longitude: '0.0',
    });
    if (CheckBranch?.branch) {
      dispatch(saveBranchction(CheckBranch.branch));
    }
  };

  const LocationGetingFunction = async () => {
    setPermission(false);
    await proceedWithLocation();
  };

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const requestPermission1 = async () => {
        const permissionType =
          Platform.OS === 'ios'
            ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
            : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

        const result = await check(permissionType);

        if (!isActive) return;

        if (result === RESULTS.GRANTED) {
          await proceedWithLocation();
        } else if (result === RESULTS.DENIED) {
          setPermission(true);
        } else {
          await fetchDefaultBranch();
        }
      };

      requestPermission1();

      return () => {
        isActive = false;
      };
    }, []),
  );
  const increment = useCallback((payload: any) => {
    dispatch(incrementAction(payload));
  }, []);
  const decrement = useCallback((payload: any) => {
    dispatch(decrementAction(payload));
  }, []);
  const isOpen = isBranchOpen(Branch);

  return (
    <View style={[tailwind('h-full bg-secondary'), {}]}>
      <PermissionModal
        title={'Use Your Location'}
        visible={permission}
        action={LocationGetingFunction}
        SetVisible={(val: boolean) => {
          setPermission(val);
          if (!val) {
            fetchDefaultBranch();
          }
        }}
        subtitle={
          'Bakery Maharaj requires access to your location to accurately verify branch availability and ensure smooth deliveries near you'
        }
        OK={'Turn On'}
        cancel={'No Thanks'}
                type={1}

      />
      <Topbar title={route?.params?.title} type={3} />
      <ScrollView
        style={[tailwind('mt-3')]}
        showsVerticalScrollIndicator={false}
      >
        {route?.params?.data?.map((items: any, index: any) => {
          return (
            <ProductCart
              type={1}
              desigin_type={1}

              id={items?.product_id}
              img={items?.product_image}
              name={items?.product_name}
              key={`${items?.product_id}_${index}`}
              increment={increment}
              decrement={decrement}
              product_price={items?.product_price}
              is_favourite={items?.is_favourite}
              product_type={items?.product_type === '0'}
              isOpen={isOpen}
              product_percentage={items?.product_percentage}
              product_offer={items?.product_offer}

            />
          );
        })}
        <View style={[tailwind('h-20')]} />
      </ScrollView>
      {CartState.length > 0 && (
        <CheckOutButton
          CartState={CartState}
          totalQuantity={totalQuantity}
          navigation={navigation}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
