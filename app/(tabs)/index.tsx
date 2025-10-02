import { Button } from "@react-navigation/elements";
import React from "react";
import { View, Text, ScrollView, Image, TextInput } from "react-native";

export default function App() {
  return (
    <ScrollView>
      <Text>Premier projet react native</Text>
      <View>
        <Text>Hi everyone !!</Text>
        <Image
          source={{
            uri: "https://reactnative.dev/docs/assets/p_cat2.png",
          }}
          style={{ width: 200, height: 200 }}
        />
      </View>
      <TextInput
        style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
        }}
        defaultValue="you can type in me"
      />
      <View style={{ flex : 1,alignItems:"center", marginTop: 20, }}>
        <Button style={{width: 300}}>clique ici</Button>
      </View>
    </ScrollView>
  );
}
