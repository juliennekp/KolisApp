import React from "react";
import {
 View,
 Text,
 StyleSheet
} from "react-native";

import {
 COLORS,
 TYPOGRAPHY
} from "../theme";


export default function EmptyState(){

return(

<View style={styles.container}>

<Text style={styles.icon}>
📦
</Text>


<Text style={styles.title}>
Aucun colis trouvé
</Text>


<Text style={styles.text}>
Essayez une autre recherche
</Text>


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
 fontSize:60
},


title:{
 ...TYPOGRAPHY.h2,
 color:COLORS.text
},


text:{
 color:COLORS.textSecondary
}

})