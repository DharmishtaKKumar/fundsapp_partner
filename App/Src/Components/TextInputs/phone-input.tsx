/*
 *   File : phone-input.tsx
 *   Author URI : https://evoqins.com
 *   Description : phone input component with country selection modal
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Keyboard } from 'react-native';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CountriesModal } from '../Modals';
import COUNTRIES, { type CountryItem } from '../../../Helper/countries-list';

type PhoneTextInputProps = {
  value: string;
  label: string;
  inputRef?: React.RefObject<TextInput>;
  isMandatory: boolean;
  editable: boolean;
  error: string;
  placeholder: string;
  country_code: string;
  onChangeValue: (newValue: string) => void;
  onPressIcon?: () => void;
  countryCode?: string;
  onChangeCountryCode?: (code: string) => void;
};

export default function PhoneTextInput(props: PhoneTextInputProps): JSX.Element {
  const {
    label,
    isMandatory,
    editable = true,
    error = '',
    placeholder = 'Phone number',
    inputRef,
    onChangeValue,
    countryCode: countryCodeProp,
    onChangeCountryCode,
  } = props;

  const [value, setValue] = useState<string>(props.value ?? '');
  const [showModal, setShowModal] = useState(false);
  const [countryCode, setCountryCode] = useState(countryCodeProp ?? '+91');

  useEffect(() => {
    onChangeValue(value);
  }, [value]);

  useEffect(() => {
    if (countryCodeProp != null) {
      setCountryCode(countryCodeProp);
    }
  }, [countryCodeProp]);

  const _toggleCountriesModal = (status: boolean) => {
    Keyboard.dismiss();
    setShowModal(status);
  };

  const _handleSelectCountry = (item: CountryItem) => {
    setCountryCode(item.country_code);
    onChangeCountryCode?.(item.country_code);
  };

  const selectedCountry = COUNTRIES.find((c) => c.country_code === countryCode);
  const flagUri = selectedCountry?.flag_image;

  return (
    <View>
      {label && (
        <View style={[]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorCynder,
            ]}
          >
            {label}
            {isMandatory === true && <Text style={[Styles.colorCynder]}>*</Text>}
          </Text>
        </View>
      )}

      <View style={[Styles.rowCenter, Styles.paddingTop12]}>
        <TouchableOpacity
          activeOpacity={CONSTANTS.activeOpacity}
          onPress={() => _toggleCountriesModal(true)}
          style={[
            Styles.backgroundColorPureWhite,
            Styles.marginRight12,
            Styles.paddingHorizontal10,
            Styles.paddingVertical10,
            Styles.borderRadius12,
            Styles.rowCenter,
            Styles.borderWidth1,
            Styles.borderColorDarkGainsboro,
          ]}
        >
          {flagUri ? (
            <Image
              source={{ uri: flagUri }}
              resizeMode="contain"
              style={[Styles.height24, Styles.width24, Styles.marginRight8, Styles.borderRadius4]}
            />
          ) : (
            <View style={[Styles.height24, Styles.width24, Styles.marginRight8]} />
          )}
          <Text
            style={[
              Styles.fontSize16,
              Styles.lineHeight22,
              Styles.colorDarkCharcoal,
              Styles.rubikRegular,
            ]}
          >
            {countryCode}
          </Text>
        </TouchableOpacity>

        <View
          style={[
            Styles.paddingLeft8,
            Styles.backgroundColorPureWhite,
            Styles.flexOne,
            Styles.borderRadius12,
            Styles.height48,
            Styles.borderWidth1,
            error.length !== 0 ? Styles.borderColorLavaRed : Styles.borderColorDarkGainsboro,
          ]}
        >
          <TextInput
            value={value}
            style={[
              Styles.rubikRegular,
              Styles.fontSize16,
              Styles.lineHeight28,
              Styles.colorDarkCharcoal,
              Styles.height48,
              Styles.paddingRight16,
            ]}
            ref={inputRef}
            maxLength={countryCode === '+91' ? 10 : 15}
            keyboardType="number-pad"
            returnKeyType="done"
            cursorColor={COLORS.DIM_GRAY}
            placeholder={placeholder}
            placeholderTextColor={COLORS.GREY_OPACITY_80}
            autoFocus={false}
            editable={editable}
            onChangeText={(val) => setValue(val)}
          />
        </View>
      </View>

      {error.length !== 0 && (
        <View style={[Styles.height24, Styles.marginTop4]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize10,
              Styles.lineHeight14,
              Styles.colorLavaRed,
            ]}
            numberOfLines={1}
          >
            {'* '}
            {error}
          </Text>
        </View>
      )}

      {showModal && (
        <CountriesModal
          show={showModal}
          data={COUNTRIES}
          countryCode={countryCode}
          onClose={() => _toggleCountriesModal(false)}
          onSelect={_handleSelectCountry}
        />
      )}
    </View>
  );
}
