import React from "react";
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
} from "react-native";

import {
  COLORS,
  SPACING
} from "../theme";


export default function Loading(){

 return (

<View style={styles.container}>

<ActivityIndicator
 size="large"
 color={COLORS.primary}
/>

<Text style={styles.text}>
Chargement des colis...
</Text>

</View>

 );

}


const styles = StyleSheet.create({

container:{
 flex:1,
 justifyContent:"center",
 alignItems:"center"
},

text:{
 marginTop:SPACING.md,
 color:COLORS.textSecondary
}

});