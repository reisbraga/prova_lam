import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import BottomTabsRoutes from './tabs.routes';

//container de contextos
export function Routes() {
    return (
        <NavigationContainer>
            
            <BottomTabsRoutes />

        </NavigationContainer>
    )
}