import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Dimensions,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import tailwind from '@tailwind';
import { AddressTitleOptions, Topbar } from '@Component';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  acquireGPSPermission,
  errorBox,
  getLocationCoords,
} from '../../workers/utils';
import {
  googleReverseCodingRemote,
  reverseGeoCodeRemote,
  searchAddressRemote,
  googlePlacesTextSearchRemote,
} from '../../constants/geoLocation';
import MapView from 'react-native-maps';
import assets_manifest from '@assets';
import Icon from 'react-native-vector-icons/Ionicons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { saveAddresses } from '@actions/userActions';
import {
  get_Add_UserAddress,
  get_allAddressList,
  get_allAddressList1,
} from '@remote/userRemote';
import { useDispatch, useSelector } from 'react-redux';
import Modal from 'react-native-modal';
import PermissionModal from '../../workers/Permission';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import SearchIcons from '../../assets/icons/SvgIcons/SearchIcon';
import { CloseIcon } from '../../assets/icons';

export default function AddAddressScreen() {
  const navigation = useNavigation();
  const mapRef = useRef<any>(null);
  const { height } = useWindowDimensions();
  const dispatch = useDispatch();
  const route = useRoute();
  const ID = useSelector((state: any) => state.user.user_id);

  const [localLocation, setLocalLocation] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);
  const [title, setTitle] = useState('Home');
  const [landmark, setLandmark] = useState('');
  const [address, setAddress] = useState('');
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const MAP_HEIGHT = height / 2.7;
  const [permissionVisible, setPermissionVisible] = useState(false);

  const proceedWithLocation = async (isActive: boolean) => {
    const locationCoords = await getLocationCoords();
    if (locationCoords && isActive) {
      setLocalLocation({
        latitude: Number(locationCoords.latitude),
        longitude: Number(locationCoords.longitude),
        latitudeDelta: 0.0065,
        longitudeDelta: 0.0065,
      });

      const reverseData = await reverseGeoCodeRemote(locationCoords);
      setAddress(reverseData?.display_name || '');
    }
  };

  const LocationGetingFunction = async () => {
    setPermissionVisible(false);
    const permissionRes = await acquireGPSPermission();
    if (permissionRes?.status) {
      await proceedWithLocation(true);
    }
  };

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const init = async () => {
        try {
          if (route?.params?.user_address_id) {
            const addressList = await get_allAddressList1(ID);
            const list = addressList?.GTS || [];
            console.log('Address List:', list);
            const selectedAddress = list.find(
              item =>
                String(item.user_address_id) ===
                String(route.params.user_address_id),
            );

            if (
              selectedAddress &&
              selectedAddress.user_address_latitude &&
              selectedAddress.user_address_longitude &&
              isActive
            ) {
              setLocalLocation({
                latitude: Number(selectedAddress.user_address_latitude),
                longitude: Number(selectedAddress.user_address_longitude),
                latitudeDelta: 0.0065,
                longitudeDelta: 0.0065,
              });

              setTitle(selectedAddress.user_address_name || '');
              setLandmark(selectedAddress.user_address_landmark || '');
              setAddress(selectedAddress.user_address_details || '');
              return;
            }
          }

          const permissionType =
            Platform.OS === 'ios'
              ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
              : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

          const result = await check(permissionType);

          if (!isActive) return;

          if (result === RESULTS.GRANTED) {
            await proceedWithLocation(isActive);
          } else if (result === RESULTS.DENIED) {
            setPermissionVisible(true);
          } else {
            // Default to some location or keep empty and let user search
            setLocalLocation({
              latitude: 10.3833, // Example Pudukkottai coords
              longitude: 78.8167,
              latitudeDelta: 0.0065,
              longitudeDelta: 0.0065,
            });
          }
        } catch (error) {
          console.log('Map init error:', error);
        }
      };

      init();

      return () => {
        isActive = false;
      };
    }, [route?.params?.user_address_id, ID]),
  );


  const onRegionChangedinMap = async (newLocation: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  }) => {
    setLocalLocation({
      latitude: newLocation.latitude,
      longitude: newLocation.longitude,
      latitudeDelta: newLocation.latitudeDelta,
      longitudeDelta: newLocation.longitudeDelta,
    });

    // 🔹 Optional: debounce this in real apps
    const reverseData = await reverseGeoCodeRemote({
      latitude: newLocation.latitude,
      longitude: newLocation.longitude,
    });

    if (reverseData?.display_name) {
      setAddress(reverseData.display_name);
      setSearchText(reverseData.display_name);
      setShowSearchPopup(false);
    }
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
  };

  const handleSearchSubmit = async () => {
    if (!searchText.trim()) {
      setSearchResults([]);
      setShowSearchPopup(false);
      return;
    }

    setSearchLoading(true);
    let results = [];

    try {
      const fallback = await searchAddressRemote(searchText.trim());
      results = fallback || [];
      console.log('OSM search results:', results.length);

      if (results.length === 0) {
        const googleResponse = await googlePlacesTextSearchRemote(
          searchText.trim(),
        );
        results = googleResponse?.candidates || [];
        console.log('Google search results:', results.length);
      }
    } catch (error) {
      console.error('Search error:', error);
    }

    setSearchResults(results);
    setSearchLoading(false);
    setShowSearchPopup(true);
  };

  const onSelectSearchItem = (item: any) => {
    let latitude = 0;
    let longitude = 0;

    if (item.geometry?.location) {
      latitude = Number(item.geometry.location.lat);
      longitude = Number(item.geometry.location.lng);
    } else if (item.lat && item.lon) {
      latitude = Number(item.lat);
      longitude = Number(item.lon);
    } else if (item.latitude && item.longitude) {
      latitude = Number(item.latitude);
      longitude = Number(item.longitude);
    }

    console.log('Selection:', { latitude, longitude, itemName: item.name });

    if (!latitude || !longitude) {
      errorBox('Invalid location coordinates');
      return;
    }

    const coords = {
      latitude,
      longitude,
      latitudeDelta: 0.0065,
      longitudeDelta: 0.0065,
    };

    setLocalLocation(coords);
    const description =
      item.formatted_address ||
      item.display_name ||
      item.description ||
      item.name ||
      '';

    if (!description) {
      errorBox('No address found for this location');
      return;
    }

    setAddress(description);
    setSearchText(description);
    setShowSearchPopup(false);
    setSearchResults([]);

    if (mapRef.current?.animateToRegion) {
      mapRef.current.animateToRegion(coords, 500);
    }
  };

  const submitAddress = async () => {
    if (title && address) {
      setLoading(true);
      const response = await get_Add_UserAddress({
        user_id: ID,
        address_name: title,
        landmark: landmark,
        address: address,
        latitude: localLocation?.latitude,
        longitude: localLocation?.longitude,
      });

      setLoading(false);
      if (response) {
        const All_Address_List = await get_allAddressList1(ID);
        dispatch(saveAddresses(All_Address_List?.GTS));

        navigation.goBack();
      } else {
        setTimeout(() => {
          errorBox('Address resident type is already exists in your account');
        }, 1000);
      }
    } else {
      errorBox('Title, Address all are Required');
    }
  };
  const SubTitle = (props: any) => {
    return (
      <View style={[tailwind(' p-2 my-1')]}>
        <Text style={[tailwind('font-bold text-black text-base')]}>
          {props.text}
        </Text>
      </View>
    );
  };

  const LandmarkInput = (props: any) => {
    return (
      <View style={[tailwind('px-2')]}>
        <TextInput
          value={props.value}
          onChangeText={e => props.setLandmark(e)}
          style={[
            tailwind(
              'bg-white rounded p-2 flex-grow font-bold text-black py-3',
            ),
          ]}
        />
      </View>
    );
  };

  const AddressInput = props => {
    return (
      <View style={[tailwind('px-2')]}>
        <TextInput
          multiline={true}
          onChangeText={e => props.setAddress(e)}
          height={80}
          value={props.value}
          style={[
            tailwind(
              'bg-white rounded p-2 flex-grow font-bold text-black py-3',
            ),
          ]}
        />
      </View>
    );
  };
  const MapMarker = (props: any) => {
    const { height, width } = useWindowDimensions();
    const MAP_HEIGHT = height / 2.5;
    const MARKER_TOP_OFFSET = MAP_HEIGHT / 2.6;
    const MARKER_WIDTH_OFFSET = width / 2 - 18;
    return (
      <View
        style={[
          tailwind('absolute  rounded-full'),
          { top: MARKER_TOP_OFFSET, left: MARKER_WIDTH_OFFSET },
        ]}
      >
        <Image
          source={assets_manifest.locationpin}
          style={{ width: 50, height: 50, resizeMode: 'contain' }}
        />
      </View>
    );
  };
  return (
    <View style={[tailwind('h-full bg-secondary'), {}]}>
      <PermissionModal
        title={'Use Your Location'}
        visible={permissionVisible}
        action={LocationGetingFunction}
        SetVisible={(val: boolean) => {
          setPermissionVisible(val);
          if (!val) {
            // Default location if canceled
            setLocalLocation({
              latitude: 10.3833,
              longitude: 78.8167,
              latitudeDelta: 0.0065,
              longitudeDelta: 0.0065,
            });
          }
        }}
        subtitle={
          'Bakery Maharaj requires access to your location to help you find and save your delivery address more easily'
        }
        type={1}
        OK={'Turn On'}
        cancel={'No Thanks'}
      />
      <Topbar title={"Set Address"} type={3} />
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <View style={[tailwind('mx-3 mt-3')]}>
          <View
            style={[
              tailwind(
                'bg-white rounded-xl flex-row items-center px-3 border ',
              ), { position: "absolute", zIndex: 10, width: "94%" }
            ]}
          >
            <SearchIcons color={'gray'} />

            {/* <Icon name="search" size={20} color="gray" /> */}
            <TextInput
              placeholder="Search Address..."
              placeholderTextColor={'gray'}
              value={searchText}
              onChangeText={handleSearchChange}
              onSubmitEditing={handleSearchSubmit}
              returnKeyType="search"
              style={[
                tailwind('flex-1 py-3 ml-2 font-semi text-black'),
              ]}
            />
            {searchText?.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  setSearchText('');
                  setSearchResults([]);
                  setShowSearchPopup(false);
                }}
              >
                <CloseIcon width={24} height={24} type={2} />

                {/* <Icon name="close-circle" size={20} color="gray" /> */}
              </TouchableOpacity>
            )}
          </View>
          <Modal
            isVisible={showSearchPopup}
            onBackdropPress={() => setShowSearchPopup(false)}
            onBackButtonPress={() => setShowSearchPopup(false)}
            useNativeDriver={true}
            animationIn="slideInUp"
            animationOut="slideOutDown"
            backdropOpacity={0.3}
            style={{ justifyContent: 'flex-end', margin: 0 }}
          >
            <View
              style={[
                tailwind('bg-white rounded-t-3xl'),
                { maxHeight: 300, paddingBottom: 20 },
              ]}
            >
              {/* Header */}
              <View
                style={[
                  tailwind('px-4 py-4 border-b border-gray-200 flex-row items-center justify-between'),
                ]}
              >
                <Text style={[tailwind('text-base font-bold text-black')]}>
                  Search Results
                </Text>
                <TouchableOpacity onPress={() => setShowSearchPopup(false)}>
                  <CloseIcon width={24} height={24} />
                  {/* <Icon name="close" size={24} color="black" /> */}
                </TouchableOpacity>
              </View>

              {/* Content */}
              {searchLoading ? (
                <View style={[tailwind('py-8 items-center justify-center')]}>
                  <ActivityIndicator size="large" color="#000" />
                  <Text style={[tailwind('text-gray-500 mt-2')]}>Searching...</Text>
                </View>
              ) : searchResults?.length === 0 ? (
                <View style={[tailwind('py-8 items-center justify-center')]}>
                  {/* <Icon name="location-outline" size={32} color="#ccc" /> */}
                  <Image style={[tailwind(''), {
                    width: 100,
                    height: 100,
                  }]} source={assets_manifest?.NewPlaceHolder} />
                  <Text style={[tailwind('text-center py-3 text-gray-500 font-regular mt-2')]}>
                    No addresses found.
                  </Text>
                </View>
              ) : (
                <ScrollView style={[tailwind('px-2')]}>
                  {searchResults.map((item, index) => (
                    <TouchableOpacity
                      key={`${item.place_id || item.id || index}`}
                      onPress={() => onSelectSearchItem(item)}
                      style={[tailwind('px-4 py-4 border-b border-gray-100')]}
                    >
                      <View style={[tailwind('flex-row items-start')]}
                      >
                        {/* <Icon
                          name="location"
                          size={18}
                          color="#666"
                          style={[tailwind('')]}
                        /> */}
                        <Image style={[tailwind('mr-3 mt-1'), { height: 18, width: 18 }]} source={require('../../assets/images/mapicon.png')} />

                        <Text
                          style={[tailwind('text-sm text-black flex-1')]}
                          numberOfLines={2}
                        >
                          {item.formatted_address || item.display_name || item.description || item.name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </View>
          </Modal>
        </View>
        {localLocation ? (
          <View style={{ height: MAP_HEIGHT }}>
            <MapView
              ref={mapRef}
              initialRegion={{
                latitude: parseFloat(localLocation.latitude),
                longitude: parseFloat(localLocation.longitude),
                latitudeDelta: parseFloat(localLocation.latitudeDelta),
                longitudeDelta: parseFloat(localLocation.longitudeDelta),
              }}
              // customMapStyle={mapStyle}
              showsUserLocation={true}
              showsMyLocationButton={true}
              zoomControlEnabled={true}
              loadingEnabled={true}
              onRegionChangeComplete={newLocation => {
                onRegionChangedinMap(newLocation);
              }}
              style={{ height: MAP_HEIGHT }}
            >
              {/* <Marker
                                coordinate={{
                                    latitude: localLocation?.latitude,
                                    longitude: localLocation?.longitude,
                                }}></Marker> */}
            </MapView>
          </View>
        ) : (
          <MapLoading />
        )}
        <MapMarker />
        <View style={[tailwind('mx-3')]}>
          <SubTitle text="Resident Type" />
          <AddressTitleOptions title={title} setTitle={setTitle} />
          <SubTitle text="Address" />
          <AddressInput
            multiline={true}
            value={address}
            setAddress={setAddress}
          />
          <SubTitle text="Landmark" />
          <LandmarkInput value={landmark} setLandmark={setLandmark} />
        </View>
      </KeyboardAwareScrollView>
      <TouchableOpacity
        onPress={submitAddress}
        style={[
          tailwind(
            ' w-full flex flex-row items-center justify-center p-3 rounded-xl ',
          ),
        ]}
      >
        <View
          style={[
            tailwind(
              'w-full flex flex-row items-center justify-center p-3 rounded-xl ',
            ),
            { backgroundColor: '#000000' },
          ]}
        >
          {loading ? (
            <ActivityIndicator
              color="white"
              size="small"
              style={[tailwind('ml-3')]}
            />
          ) : null}
          <Text
            style={[
              tailwind(' text-white font-bold text-center font-15 px-2'),
              // { fontWeight: Platform.OS === 'android' ? '' : 'bold' },
            ]}
          >
            SAVE ADDRESS
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
const MapLoading = () => {
  return (
    <View
      style={[
        tailwind('bg-white'),
        { height: Dimensions.get('window').height / 2 },
      ]}
    >
      <Text style={[tailwind('text-base text-center font-regular py-4')]}>
        Loading ...
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerMarker: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -22.5 }, { translateY: -45 }],
  },
});
