import React from 'react';
import {act, create, type ReactTestRenderer} from 'react-test-renderer';
import App from '../src';

jest.mock('@htyf-mp/js-sdk', () => ({}));
jest.mock('@react-navigation/native', () => ({NavigationContainer: 'NavigationContainer'}));
jest.mock('@react-navigation/stack', () => ({
  CardStyleInterpolators: {forVerticalIOS: jest.fn(), forHorizontalIOS: jest.fn()},
  createStackNavigator: () => ({Navigator: 'Navigator', Screen: 'Screen'}),
}));
jest.mock('../src/pages', () => ({home: () => null}));

test('opens the main screen with the home router', () => {
  let renderer!: ReactTestRenderer;
  act(() => { renderer = create(<App />); });
  const root = renderer.root.findByProps({initialRouteName: 'MainScreen'});
  const screen = root.findByProps({name: 'MainScreen'});
  const Router = screen.props.component;
  act(() => { renderer.update(<Router />); });
  const home = renderer.root.findByProps({initialRouteName: 'home'});
  expect(home.findByProps({name: 'home'}).props.component).toBeInstanceOf(Function);
  act(() => { renderer.unmount(); });
});
