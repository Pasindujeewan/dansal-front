import React, { useState } from "react";

import { View, Text, StyleSheet } from "react-native";

import MapView, { Marker } from "react-native-maps";

export default function MapScreen() {
  const [selectedDansal, setSelectedDansal] = useState(null);

  const dansals = [
    {
      id: 1,
      title: "Rice Dansal",
      description: "Free rice and curry",
      latitude: 6.9271,
      longitude: 79.8612,
      color: "orange",
    },

    {
      id: 2,
      title: "Tea Dansal",
      description: "Free milk tea",
      latitude: 6.92,
      longitude: 79.85,
      color: "green",
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 6.9271,
          longitude: 79.8612,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {dansals.map((item) => (
          <Marker
            key={item.id}
            coordinate={{
              latitude: item.latitude,
              longitude: item.longitude,
            }}
            pinColor={item.color}
            onPress={() => setSelectedDansal(item)}
          />
        ))}
      </MapView>

      {selectedDansal && (
        <View style={styles.bottomCard}>
          <Text style={styles.title}>{selectedDansal.title}</Text>

          <Text style={styles.description}>{selectedDansal.description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    width: "100%",
    height: "100%",
  },

  bottomCard: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,

    backgroundColor: "#ffffff",

    padding: 20,
    borderRadius: 20,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,

    elevation: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    color: "#475569",
  },
});
