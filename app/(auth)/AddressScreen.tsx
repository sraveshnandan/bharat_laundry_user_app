import AddressSelector from "@/components/map/AddressSelector";
import { addAddress } from "@/services/user/user.services";
import { useAuthStore } from "@/store/authStore";
import { IAddressPayload } from "@/types";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

const AddressScreen = () => {
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState<boolean>(false);
  const [addressPayload, setAddressPayload] = useState<IAddressPayload | null>(
    null
  );

  const handleAddressUpdate = async () => {
    try {
      setLoading(true);
      const res = await addAddress(addressPayload!);
      if (res.success) {
        // TODO: have to write on success login
        const newAddress = user?.addresses;
        newAddress?.push(res.address);
        const newUserData = { ...user, addresses: newAddress };
        setUser(newUserData as any);

        console.log("address res", JSON.stringify(res, null, 2));
        return router.replace(`/(tabs)/Laundry`);
      } else {
        return Alert.alert("Error", "Unable to process your request.");
      }
    } catch (error) {
      return Alert.alert("Error", "Unable to process your request.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.container}>
      <AddressSelector
        handleAddressPayload={(data) => setAddressPayload(data)}
      />
    </View>
  );
};

export default AddressScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
