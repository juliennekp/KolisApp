import React from "react";
import {
 View,
 Text,
 Button,
 StyleSheet
} from "react-native";

import {
 COLORS
} from "../theme";


type Props={
 onRetry:()=>void;
}


export default function ErrorState({
onRetry
}:Props){


return(

<View style={styles.container}>

<Text style={styles.icon}>
⚠️
</Text>


<Text style={styles.title}>
Une erreur est survenue
</Text>


<Button
 title="Réessayer"
 onPress={onRetry}
/>


</View>


)

}


const styles=StyleSheet.create({

container:{
 flex:1,
 justifyContent:"center",
 alignItems:"center"
},

icon:{
 fontSize:50
},

title:{
 color:COLORS.danger,
 marginBottom:20,
 fontSize:18,
 fontWeight:"700"
}

})