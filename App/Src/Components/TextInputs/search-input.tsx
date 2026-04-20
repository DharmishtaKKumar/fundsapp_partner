/*
 *   File : search-input.js
 *   Author URI : https://evoqins.com
 *   Description : search input component
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import { View, TextInputProps, Text, TextInput, TouchableOpacity, Keyboard } from 'react-native';
import Autocomplete from 'react-native-autocomplete-input';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';

// search input props data object
type SearchInputProp = {
  type: number;
  editable: boolean;
  autoFocus: boolean;
  onPressItem: (value: string) => void;
  onPressSearchFundScreen?: () => void;
  onPressFilter?: (val: any) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  onSubmit?: (val: any) => void;
  value?: string;
};

const SearchInput: React.FC<SearchInputProp> = (props: SearchInputProp) => {
  // useRef variable
  // state for input value
  const [inputValue, setInputValue] = useState<string>(props.value || '');

  useEffect(() => {
    if (props.value !== undefined) {
      setInputValue(props.value);
    }
  }, [props.value]);
  // ref for TextInput
  const inputRef = useRef<TextInput>(null);

  // Added useEffect to blur input when keyboard is dismissed (e.g. back button)
  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      inputRef.current?.blur();
    });

    return () => {
      keyboardDidHideListener.remove();
    };
  }, []);

  //Function to navigate to search fund screen
  const _handleSearchFundScreen = () => {
    if (props.onPressSearchFundScreen) {
      props.onPressSearchFundScreen();
    }
  };

  // Function - clearing input
  const _handleFilter = () => {
    if (props.onPressFilter) {
      props.onPressFilter('');
    }
  };

  // Function - handle text change
  const _handleText = (value: string) => {
    if (props.value === undefined) {
      setInputValue(value);
    }
    props.onPressItem(value);
  };

  const RenderTextInput = React.useCallback(
    (_: TextInputProps) => (
      <View
        style={[
          Styles.rowCenter,
          Styles.height40,
          props.type == 2 ? [Styles.width190] : Styles.flexOne,
          props.type == 4 && [
            Styles.fullWidth,
            Styles.borderRadius12,
            Styles.borderWidth2,
            Styles.borderColorWhite,
            Styles.backgroundColorWhiteOpacity70,
            Styles.paddingHorizontal12,
            Styles.alignItemsCenter,
          ],
        ]}
      >
        <Icon
          name={'search'}
          size={CONSTANTS.Width17}
          color={COLORS.CYNDER}
          style={[Styles.marginRight6]}
        />

        <View style={[Styles.rowSpaceCenter, Styles.flexOne]}>
          {props.editable == true ? (
            <TextInput
              value={inputValue}
              placeholder={props.placeholder}
              style={[
                Styles.flexOne,
                Styles.height40,
                Styles.rubikRegular,
                Styles.fontSize14,
                Styles.lineHeight24,
                Styles.colorBlack,
                Styles.paddingVertical10,
                Styles.marginTop1,
                Styles.marginTop2,
              ]}
              ref={inputRef}
              placeholderTextColor={props.placeholderTextColor}
              selectionColor={COLORS.LAVENDER}
              returnKeyType="done"
              cursorColor={COLORS.LAVENDER}
              autoFocus={props.autoFocus}
              onChangeText={(val) => {
                _handleText(val);
              }}
              onSubmitEditing={() => {
                Keyboard.dismiss();
                inputRef.current?.blur();
              }}
            />
          ) : (
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _handleSearchFundScreen()}
            >
              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.colorDimGray,
                ]}
              >
                Search Here “Large Cap Funds”
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {props.type == 1 && (
          <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={() => _handleFilter()}>
            <Icon
              name={'filter'}
              size={CONSTANTS.Width17}
              color={COLORS.CYNDER}
              // style={[Styles.marginRight4]}
            />
          </TouchableOpacity>
        )}
      </View>
    ),
    [inputValue, props],
  );

  return (
    <View
      style={[
        props.type == 2 ? [Styles.width190] : Styles.flexOne,
        Styles.backgroundColorWhiteOpacity70,
        Styles.borderRadius12,
      ]}
    >
      <Autocomplete
        data={[]}
        hideResults={true}
        value={inputValue}
        autoFocus={props.autoFocus}
        editable={props.editable}
        style={[Styles.height40]}
        selectionColor={COLORS.GREY}
        inputContainerStyle={[
          Styles.rowSpaceCenter,
          Styles.height40,
          Styles.paddingVertical10,
          props.type == 4 ? Styles.paddingLeft12 : Styles.paddingHorizontal12,
          Styles.borderRadius12,
          Styles.borderWidth1,
          Styles.borderColorWhite,
        ]}
        listContainerStyle={[Styles.center]}
        onChangeText={(val) => console.log('this is ::=>', val)}
        renderTextInput={RenderTextInput}
      />
    </View>
  );
};

export default SearchInput;
