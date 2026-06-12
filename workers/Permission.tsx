/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/self-closing-comp */
/* eslint-disable prettier/prettier */
import React from 'react';
import {
  Image,
  Linking,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions
} from 'react-native';
import Modal from 'react-native-modal';
import assets_manifest from '@assets';
import tailwind from '@tailwind';
interface PropTypes {
  subtitle: string;
  action: any;
  title: string;
  visible: boolean;
  SetVisible: any;
  OK: string;
  cancel: string;
  type:number
}

export default function PermissionModal(props: PropTypes) {
  const {height, width} = useWindowDimensions();
  return (
    <Modal
    backdropOpacity={0.15} // Keep the background semi-transparent if needed
    style={[
      tailwind('h-full w-full m-0'), // Ensures the modal spans the full screen
      { backgroundColor: 'transparent' }, // Keep background transparent
    ]}
    isVisible={props.visible}
    onBackButtonPress={() => {
      props.SetVisible(false);
    }}
  >
    <View
      style={[
        tailwind('flex-1 items-center '), // Ensure content is centered
        { backgroundColor: '#ffffff' }, // Set background color for the content
      ]}
    >
      <View  style={[tailwind('flex-1'),{justifyContent:"center",alignItems:"center"}]}>

      <Image
        resizeMode="contain"
        source={assets_manifest.mapicon}
        style={{
          height:40,width:40,
          // height: height / 6,
          // width: width / 3,
          marginVertical: 16,tintColor:"green"
        }}
      />
      <Text
        numberOfLines={1}
        style={[
          tailwind('text-black font-bold py-2 text-center'),
          { fontSize: 19 },
        ]}
      >
        {props.title}
      </Text>
      {props.subtitle ? (
        <Text
          style={[
            tailwind('font-bold text-gray text-center py-3 mx-4'),
            { fontSize: 16 },
          ]}
        >
          {props.subtitle}
        </Text>
      ) : null}
    <Image
        resizeMode="contain"
        source={assets_manifest.maptrack}
        style={{
          // height:50,width:50,
          height: height / 3.3,
          width: width / 1.1,resizeMode:"contain",borderRadius:10,marginTop:20
        }}
      />
            </View>
{
  props?.type!==1?<View
  style={[
    tailwind('flex-row items-center justify-between w-full px-4 mb-3'),{marginTop:"auto"}
  ]}
>

   <TouchableOpacity
    onPress={() => {
      props.SetVisible(props?.type == 1 ? true : false);
    }}
    style={[
      tailwind('rounded-xl my-2 bg-primary'),
      { width: '45%' },
    ]}
  >
    <Text
      style={[
        tailwind('font-bold text-center py-3 text-white'),
        { fontSize: 16 },
      ]}
    >
      {props.cancel}
    </Text>
  </TouchableOpacity>
  
  <TouchableOpacity
    onPress={props.action}
    style={[
      tailwind('rounded-xl my-2'),
      { backgroundColor: '#EB5757', width: '45%' },
    ]}
  >
    <Text
      style={[
        tailwind('font-bold text-center py-3 text-white'),
        { fontSize: 16 },
      ]}
    >
      {props.OK}
    </Text>
  </TouchableOpacity>
 
  </View>: <View
        style={[
          tailwind('w-full px-4 mb-3'),{marginTop:"auto",marginLeft:"auto"}
        ]}
      >
      
         {/* <TouchableOpacity
          onPress={() => {
            props.SetVisible(props?.type == 1 ? true : false);
          }}
          style={[
            tailwind('rounded-xl my-2 bg-primary'),
            { width: '45%' },
          ]}
        >
          <Text
            style={[
              tailwind('font-bold text-center py-3 text-white'),
              { fontSize: 16 },
            ]}
          >
            {props.cancel}
          </Text>
        </TouchableOpacity> */}
        
        <TouchableOpacity
          onPress={props.action}
          style={[
            tailwind('rounded-xl my-2'),
            { backgroundColor: '#EB5757', width: '45%',marginLeft:"auto" },
          ]}
        >
          <Text
            style={[
              tailwind('font-bold text-center py-3 text-white'),
              { fontSize: 16 },
            ]}
          >
            {props.OK}
          </Text>
        </TouchableOpacity>
       
        </View>
}
     
        
    </View>
  </Modal>
  
  );
}
