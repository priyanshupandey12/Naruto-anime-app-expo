import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './navigation/navigator/RootNavigation';


export default function App() {
  return (
   <NavigationContainer>
     <RootNavigation />
   </NavigationContainer>
  );
}