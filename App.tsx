/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import RootNavigation from './navigations/RootNavigation';
import React, { useEffect, useRef, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  Alert,
  BackHandler,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
  Linking,
  Image,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { SafeAreaView as RNSafeAreaView } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import Icon from 'react-native-vector-icons/Ionicons';

import { QueryClient, QueryClientProvider } from 'react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import store from './store';
import Toast from 'react-native-toast-message';
import { toastConfig } from './constants/toastConfig';
import { ThemeProvider } from './screens/context/ThemeContext';
import ReactNativeBiometrics from 'react-native-biometrics';
import { NavigationContainer } from '@react-navigation/native';
import RNRestart from 'react-native-restart';
import NetInfo from '@react-native-community/netinfo';
import { CloseIcon, CloudIcon, SettingIcon, TryagainIcon } from './assets/icons';
import tailwind from '@tailwind';
import assets_manifest from '@assets';
import { getAppControll, getAppControll1 } from '@remote/userRemote';

function App() {
  const queryClient = new QueryClient();
  const [loading, setLoading] = useState(true);
  const navigationRef = useRef(null);
  let versioncode = DeviceInfo.getVersion();
  const [data, setData] = useState(null);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [dismissedUpdate, setDismissedUpdate] = useState(false); // New state for dismissing update prompt
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        setOffline(false);
      } else {
        setOffline(true);
      }
    });
  }, [NetInfo]);
  useEffect(() => {
    (async () => {
      const appControll = await getAppControll1();
      console.log(
        'appControll',
         appControll?.GTS?.ios_app_version,
         appControll?.GTS.android_app_version,
        versioncode,
      );
      const latestVersion =
        Platform.OS === 'ios'
          ? appControll?.GTS?.ios_app_version
          : appControll?.GTS.android_app_version;

      if (latestVersion && latestVersion !== versioncode) {
        setUpdateAvailable(true);
      }
      if (appControll?.status) {
        setData(appControll?.data);
      } else {
        setData(null);
      }
      // console.log('appControllappControll', appControll);
      // console.log("versioncode",versioncode)
    })();
  }, []);
  const appRestart = async () => {
    RNRestart.Restart();
  };
  const openSettings = async () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };
  const openStore = () => {
    if (Platform.OS == 'android') {
      Linking.openURL(
        'https://play.google.com/store/apps/details?id=com.bakerymagaraj.pudukkottai&hl=en_IN',
      ); // Replace 'com.yourappname' with your app’s package name
    } else {
      Linking.openURL(
        'https://apps.apple.com/in/app/bakery-maharaj/id6761612751',
      );
    }
  };
  const barStyle =
    Platform.OS === 'android' ? 'light-content' : 'light-content';

  return (
    <>
      {/* // <SafeAreaView style={[tailwind('flex-1')]} ref={navigationRef}> */}
      <Provider store={store}>
        {offline ? (
          <View style={tailwind('bg-white h-full flex-col justify-between ')}>
            <View style={[tailwind('flex-row justify-end items-center p-3')]}>
              <Text style={[tailwind('font-regular text-right font-17 mt-12')]}>
                No Internet
              </Text>
            </View>
            <View style={[tailwind('items-center')]}>
              <CloudIcon />
              <Text style={[tailwind('font-fold text-primary font-20 text-center mt-2')]}>
                No Internet
              </Text>
            </View>
            <View style={[tailwind('py-4')]}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={appRestart}
                style={[
                  tailwind(
                    'bg-primary m-3 p-3 rounded flex-row justify-center items-center',
                  ),
                ]}
              >
                <TryagainIcon />
                <Text
                  style={[
                    tailwind(
                      'font-bold text-white text-center px-3 uppercase font-15',
                    ),
                  ]}
                >
                  Try Again
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={openSettings}
                style={[
                  tailwind(
                    'bg-secondary m-3 p-3 rounded flex-row items-center justify-center',
                  ),
                ]}
              >
                <SettingIcon />
                <Text
                  style={[
                    tailwind(
                      'font-bold text-primary text-center px-3 uppercase font-15',
                    ),
                  ]}
                >
                  Open Settings
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : updateAvailable && !dismissedUpdate ? ( // Check if update is available and not dismissed
          <View
            style={tailwind(
              'bg-white h-full flex-col justify-center items-center',
            )}
          >
            <Image
              source={assets_manifest?.App_Update}
              style={[
                tailwind(''),
                { resizeMode: 'contain', width: '100%', height: '40%' },
              ]}
            />

            {/* <Icon name="cloud-download-outline" size={100} color="black" /> */}
            <Text
              style={[
                tailwind('font-bold font-20 text-center '),
                { marginTop: '10%' },
              ]}
            >
              A new version is available!
            </Text>
            {/* <View  style={[tailwind('flex-row')]}> */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={openStore}
              style={tailwind(
                'bg-primary m-3 p-3 mt-5 rounded-lg flex-row justify-center items-center',
              )}
            >
              <Image
                source={assets_manifest?.cloud}
                style={[
                  tailwind(''),
                  { resizeMode: 'contain', width: '20', height: '20', tintColor: "white" },
                ]}
              />
              {/* <Icon name="download-outline" color="white" size={20} /> */}
              {/* <Image source={assets_manifest?.App_Update}  style={[tailwind(''),{width:"100%",height:"60%"}]}/> */}
              <Text
                style={tailwind(
                  'font-bold text-white text-center px-3 uppercase font-15',
                )}
              >
                Update Now
              </Text>
            </TouchableOpacity>
            {Platform.OS == 'ios' ? (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setDismissedUpdate(true)} // Dismiss the update prompt
                style={[tailwind(
                  'm-3 p-3 mt-5 rounded-lg flex-row justify-center items-center',
                ), { backgroundColor: "#6baa55" }]}
              >
                {/* <Icon name="close-outline" color="white" size={20} /> */}
                <CloseIcon width={24} height={24} type={1} />
                <Text
                  style={tailwind(
                    'font-bold text-white text-center px-3 uppercase font-15',
                  )}
                >
                  No Thanks
                </Text>
              </TouchableOpacity>
            ) : null}

            {/* </View> */}
          </View>
        ) : (
          <>
            <QueryClientProvider client={queryClient}>
              <SafeAreaProvider>
                <GestureHandlerRootView style={{ flex: 1 }}>
                  {/* ✅ Use a single SafeAreaView for all platforms */}
                  <SafeAreaView style={{ flex: 1, backgroundColor: '#45302B' }}>
                    <StatusBar barStyle={barStyle} backgroundColor="#45302B" />
                    <RootNavigation />
                  </SafeAreaView>
                </GestureHandlerRootView>
              </SafeAreaProvider>
              <Toast config={toastConfig} />
            </QueryClientProvider>
            {/* <Toast config={toastConfig} /> */}
          </>
        )}
      </Provider>
      {/* </SafeAreaView> */}
    </>
  );
}
export default App;
