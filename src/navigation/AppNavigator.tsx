import {createNativeStackNavigator}
from "@react-navigation/native-stack";


import ParcelListScreen 
from "../screens/ParcelListScreen";


import ParcelDetailScreen 
from "../screens/ParcelDetailScreen";


const Stack=createNativeStackNavigator();


export default function AppNavigator(){


return(

<Stack.Navigator>


<Stack.Screen

name="Liste"

component={ParcelListScreen}

/>


<Stack.Screen

name="Detail"

component={ParcelDetailScreen}

/>


</Stack.Navigator>

);


}