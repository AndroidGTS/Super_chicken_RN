import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import tailwind from '@tailwind';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface LoadingComponentProps {
    type: number; // 1 for Home, 2 for Search
}
export const LoadingComponent = ({ type }: LoadingComponentProps) => {
      const categories = Array.from({ length: 5 });
  const offers = Array.from({ length: 3 });
    if (type === 1) {
        return (
            <ScrollView
      style={{ backgroundColor: "#FFF8DC", flex: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <SkeletonPlaceholder
        borderRadius={8}
        backgroundColor="#e0c97f"
        highlightColor="#f5e6a3"
      >
        {/* Banner */}
        <SkeletonPlaceholder.Item
          width="92%"
          height={180}
          borderRadius={12}
          alignSelf="center"
          marginTop={16}
        />

        {/* Explore Label */}
        <SkeletonPlaceholder.Item
          width={160}
          height={20}
          marginLeft={16}
          marginTop={24}
        />

        {/* Categories */}
        <View style={{ flexDirection: "row", marginTop: 16, marginLeft: 12 }}>
          {categories.map((_, i) => (
            <View key={i} style={{ alignItems: "center", marginRight: 16 }}>
              <SkeletonPlaceholder.Item width={70} height={70} borderRadius={35} />
              <SkeletonPlaceholder.Item width={55} height={12} marginTop={8} />
            </View>
          ))}
        </View>

        {/* Offers Label */}
        <SkeletonPlaceholder.Item
          width={80}
          height={20}
          marginLeft={16}
          marginTop={28}
        />

        {/* Offers List */}
        <View style={{ flexDirection: "row", marginTop: 14, marginLeft: 12 }}>
          {offers.map((_, i) => (
            <SkeletonPlaceholder.Item
              key={i}
              width={160}
              height={220}
              borderRadius={12}
              marginRight={12}
            />
          ))}
        </View>

        {/* Bottom Banner */}
        <SkeletonPlaceholder.Item
          width="92%"
          height={180}
          borderRadius={12}
          alignSelf="center"
          marginTop={20}
        />
      </SkeletonPlaceholder>
    </ScrollView>
        );
    }
    if (type === 2) {
        return (
            <ScrollView style={{ backgroundColor: "#FFF8DC", flex: 1 }}>
                <SkeletonPlaceholder borderRadius={8} backgroundColor="#e0c97f" highlightColor="#f5e6a3">

                    {/* Search Bar */}
                    <SkeletonPlaceholder.Item
                        width="90%"
                        height={45}
                        borderRadius={10}
                        alignSelf="center"
                        marginTop={16}
                    />

                    {/* Product List */}
                    {[1, 2, 3, 4, 5].map((_, i) => (
                        <SkeletonPlaceholder.Item
                            key={i}
                            flexDirection="row"
                            alignItems="center"
                            marginHorizontal={16}
                            marginTop={16}
                            padding={10}
                            borderRadius={12}
                        >

                            {/* Product Image */}
                            <SkeletonPlaceholder.Item
                                width={80}
                                height={80}
                                borderRadius={10}
                            />

                            {/* Product Details */}
                            <SkeletonPlaceholder.Item marginLeft={12} flex={1}>

                                {/* Title */}
                                <SkeletonPlaceholder.Item
                                    width="80%"
                                    height={14}
                                    borderRadius={4}
                                />

                                {/* Price */}
                                <SkeletonPlaceholder.Item
                                    width="40%"
                                    height={14}
                                    borderRadius={4}
                                    marginTop={8}
                                />

                                {/* Quantity */}
                                <SkeletonPlaceholder.Item
                                    width="30%"
                                    height={12}
                                    borderRadius={4}
                                    marginTop={8}
                                />
                            </SkeletonPlaceholder.Item>

                            {/* ADD Button */}
                            <SkeletonPlaceholder.Item
                                width={70}
                                height={32}
                                borderRadius={8}
                            />

                        </SkeletonPlaceholder.Item>
                    ))}

                </SkeletonPlaceholder>
            </ScrollView>
        );
    }
    if (type === 3) {
        return (
            <ScrollView
                style={{ backgroundColor: "#FFF8DC", flex: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <SkeletonPlaceholder
                    borderRadius={8}
                    backgroundColor="#e0c97f"
                    highlightColor="#f5e6a3"
                >
                    {[...Array(10)].map((_, i) => (
                        <SkeletonPlaceholder.Item
                            key={i}
                            flexDirection="row"
                            alignItems="center"
                            marginHorizontal={16}
                            marginTop={16}
                            padding={10}
                            borderRadius={12}
                        >
                            {/* Product Image */}
                            <SkeletonPlaceholder.Item
                                width={80}
                                height={80}
                                borderRadius={10}
                            />

                            {/* Product Details */}
                            <SkeletonPlaceholder.Item marginLeft={12} flex={1}>
                                {/* Title */}
                                <SkeletonPlaceholder.Item
                                    width="80%"
                                    height={14}
                                    borderRadius={4}
                                />

                                {/* Price */}
                                <SkeletonPlaceholder.Item
                                    width="40%"
                                    height={14}
                                    borderRadius={4}
                                    marginTop={8}
                                />

                                {/* Quantity */}
                                <SkeletonPlaceholder.Item
                                    width="30%"
                                    height={12}
                                    borderRadius={4}
                                    marginTop={8}
                                />
                            </SkeletonPlaceholder.Item>

                            {/* ADD Button */}
                            <SkeletonPlaceholder.Item
                                width={70}
                                height={32}
                                borderRadius={8}
                            />
                        </SkeletonPlaceholder.Item>
                    ))}
                </SkeletonPlaceholder>
            </ScrollView>
        );
    }
    if (type === 4) {
        return (
            <ScrollView
                style={{ backgroundColor: "#FFF8DC", flex: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <SkeletonPlaceholder
                    borderRadius={8}
                    backgroundColor="#e0c97f"
                    highlightColor="#f5e6a3"
                >
                    {[...Array(10)].map((_, i) => (
                        <SkeletonPlaceholder.Item
                            key={i}
                            marginHorizontal={16}
                            marginTop={16}
                            padding={16}
                            borderRadius={12}
                        >
                            {/* Top Row */}
                            <SkeletonPlaceholder.Item
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <SkeletonPlaceholder.Item width={120} height={12} borderRadius={4} />
                                <SkeletonPlaceholder.Item width={140} height={12} borderRadius={4} />
                            </SkeletonPlaceholder.Item>

                            {/* Order ID */}
                            <SkeletonPlaceholder.Item
                                width={160}
                                height={16}
                                borderRadius={4}
                                marginTop={10}
                            />

                            {/* Divider */}
                            <SkeletonPlaceholder.Item
                                height={1}
                                width="100%"
                                marginTop={12}
                            />

                            {/* Bottom Row */}
                            <SkeletonPlaceholder.Item
                                flexDirection="row"
                                justifyContent="space-between"
                                alignItems="center"
                                marginTop={12}
                            >
                                {/* Amount */}
                                <SkeletonPlaceholder.Item width={80} height={20} borderRadius={4} />

                                {/* Status */}
                                <SkeletonPlaceholder.Item
                                    width={100}
                                    height={20}
                                    borderRadius={10}
                                />
                            </SkeletonPlaceholder.Item>
                        </SkeletonPlaceholder.Item>
                    ))}
                </SkeletonPlaceholder>
            </ScrollView>
        );
    }
    if (type === 5) {
        return (
//   <ScrollView
//     style={{ backgroundColor: "#FFF8DC", flex: 1 }}
//     showsVerticalScrollIndicator={false}
//     contentContainerStyle={{ paddingBottom: 30 }}
//   >
    <SkeletonPlaceholder
      borderRadius={8}
      backgroundColor="#e0c97f"
      highlightColor="#f5e6a3"
    >
      <SkeletonPlaceholder.Item
        flexDirection="row"
        justifyContent="space-between"
        marginHorizontal={16}
        marginTop={20}
      >
        <SkeletonPlaceholder.Item width={120} height={12} borderRadius={4} />
        <SkeletonPlaceholder.Item width={140} height={12} borderRadius={4} />
      </SkeletonPlaceholder.Item>

      <SkeletonPlaceholder.Item
        width={160}
        height={16}
        borderRadius={4}
        marginLeft={16}
        marginTop={8}
      />

      {/* Divider */}
      <SkeletonPlaceholder.Item
        height={1}
        width="90%"
        alignSelf="center"
        marginTop={16}
      />

      {/* Payment Type + Status */}
      <SkeletonPlaceholder.Item
        flexDirection="row"
        justifyContent="space-between"
        marginHorizontal={16}
        marginTop={16}
      >
        <SkeletonPlaceholder.Item width={140} height={12} borderRadius={4} />
        <SkeletonPlaceholder.Item width={80} height={12} borderRadius={4} />
      </SkeletonPlaceholder.Item>

      <SkeletonPlaceholder.Item
        flexDirection="row"
        justifyContent="space-between"
        marginHorizontal={16}
        marginTop={8}
      >
        <SkeletonPlaceholder.Item width={160} height={16} borderRadius={4} />
        <SkeletonPlaceholder.Item width={100} height={16} borderRadius={8} />
      </SkeletonPlaceholder.Item>

      {/* Divider */}
      <SkeletonPlaceholder.Item
        height={1}
        width="90%"
        alignSelf="center"
        marginTop={16}
      />

      {/* Items Added Card */}
      <SkeletonPlaceholder.Item
        marginHorizontal={16}
        marginTop={20}
        padding={16}
        borderRadius={12}
      >
        <SkeletonPlaceholder.Item width={120} height={14} borderRadius={4} />

        <SkeletonPlaceholder.Item
          flexDirection="row"
          alignItems="center"
          marginTop={16}
        >
          <SkeletonPlaceholder.Item
            width={70}
            height={70}
            borderRadius={10}
          />

          <SkeletonPlaceholder.Item marginLeft={12}>
            <SkeletonPlaceholder.Item width={140} height={14} borderRadius={4} />
            <SkeletonPlaceholder.Item
              width={100}
              height={12}
              borderRadius={4}
              marginTop={6}
            />
            <SkeletonPlaceholder.Item
              width={60}
              height={14}
              borderRadius={4}
              marginTop={6}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>
     <SkeletonPlaceholder.Item
        marginHorizontal={16}
        marginTop={20}
        padding={16}
        borderRadius={12}
      >
        <SkeletonPlaceholder.Item width={120} height={14} borderRadius={4} />

        <SkeletonPlaceholder.Item
          flexDirection="row"
          alignItems="center"
          marginTop={16}
        >
          <SkeletonPlaceholder.Item
            width={70}
            height={70}
            borderRadius={10}
          />

          <SkeletonPlaceholder.Item marginLeft={12}>
            <SkeletonPlaceholder.Item width={140} height={14} borderRadius={4} />
            <SkeletonPlaceholder.Item
              width={100}
              height={12}
              borderRadius={4}
              marginTop={6}
            />
            <SkeletonPlaceholder.Item
              width={60}
              height={14}
              borderRadius={4}
              marginTop={6}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>
      {/* Payment Details */}
      <SkeletonPlaceholder.Item
        width={140}
        height={14}
        borderRadius={4}
        marginLeft={16}
        marginTop={24}
      />

      <SkeletonPlaceholder.Item
        marginHorizontal={16}
        marginTop={12}
        padding={16}
        borderRadius={12}
      >
        {[1, 2, 3].map((_, i) => (
          <SkeletonPlaceholder.Item
            key={i}
            flexDirection="row"
            justifyContent="space-between"
            marginTop={i === 0 ? 0 : 12}
          >
            <SkeletonPlaceholder.Item width={150} height={12} borderRadius={4} />
            <SkeletonPlaceholder.Item width={60} height={12} borderRadius={4} />
          </SkeletonPlaceholder.Item>
        ))}

        {/* Total */}
        <SkeletonPlaceholder.Item
          flexDirection="row"
          justifyContent="space-between"
          marginTop={16}
        >
          <SkeletonPlaceholder.Item width={80} height={16} borderRadius={4} />
          <SkeletonPlaceholder.Item width={80} height={16} borderRadius={4} />
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>

      {/* Delivery Address */}
      <SkeletonPlaceholder.Item
        width={140}
        height={14}
        borderRadius={4}
        marginLeft={16}
        marginTop={24}
      />

      {/* Bottom Total Button */}
      <SkeletonPlaceholder.Item
        marginHorizontal={16}
        marginTop={12}
        height={55}
        borderRadius={12}
      />

    </SkeletonPlaceholder>
//   </ScrollView>
);
    }



}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});