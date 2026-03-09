/*
 *   File : countries-modal.tsx
 *   Description : countries selection modal for phone input
 *   Author URI : https://evoqins.com
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  KeyboardAvoidingView,
  TouchableOpacity,
  FlatList,
  TextInput,
  Platform,
} from 'react-native';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import Icon from '../../../Assets/icon';
import type { CountryItem } from '../../../Helper/countries-list';

type CountriesModalProps = {
  show: boolean;
  data: CountryItem[];
  countryCode: string;
  onClose: () => void;
  onSelect: (item: CountryItem) => void;
};

const CountriesModal: React.FC<CountriesModalProps> = (props) => {
  const searchRef = useRef<TextInput>(null);

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [countryCode, setCountryCode] = useState(props.countryCode);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(props.show);
  const [countriesList, setCountriesList] = useState<CountryItem[]>(props.data);

  useEffect(() => {
    setModalVisible(props.show);
    setCountriesList(props.data);
  }, [props.show, props.data]);

  useEffect(() => {
    setCountryCode(props.countryCode);
  }, [props.countryCode]);

  const _onClose = () => {
    props.onClose();
  };

  const _handleSelect = (item: CountryItem) => {
    props.onSelect(item);
    props.onClose();
  };

  const _handleSearch = (val: string) => {
    setSearchQuery(val);
    if (val) {
      const filtered = props.data.filter((item) =>
        item.country_name.toLowerCase().includes(val.toLowerCase()),
      );
      setCountriesList(filtered);
    } else {
      setCountriesList(props.data);
    }
  };

  return (
    <Modal animationType="fade" transparent visible={modalVisible} onRequestClose={_onClose}>
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity
          style={[
            Styles.flexOne,
            Styles.justifyFlexEnd,
            Styles.alignItemsCenter,
            { backgroundColor: COLORS.MODAL },
          ]}
          onPress={_onClose}
        >
          <TouchableOpacity
            style={[
              Styles.fullWidth,
              Styles.paddingHorizontal16,
              Styles.borderTopRightRadius16,
              Styles.borderTopLeftRadius16,
              Styles.backgroundColorPureWhite,
              Styles.maxHeight70,
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            {/* heading */}
            <View
              style={[
                Styles.rowCenter,
                Styles.spaceBetween,
                Styles.paddingBottom16,
                Styles.marginVertical16,
                Styles.borderBottomWidth1,
                Styles.borderColorDarkGainsboro,
              ]}
            >
              <Text
                style={[
                  Styles.rubikSemibold,
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.colorBlack,
                ]}
              >
                Select your country
              </Text>

              <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={_onClose}>
                <Icon name="close" size={CONSTANTS.Width24} color={COLORS.BLACK} />
              </TouchableOpacity>
            </View>

            {/* search */}
            <View
              style={[
                Styles.rowCenter,
                Styles.height40,
                Styles.borderRadius12,
                Styles.paddingHorizontal16,
                Styles.borderWidth1,
                Styles.marginBottom16,
                isSearchFocused
                  ? Styles.borderColorCornFlowerBlue
                  : Styles.borderColorDarkGainsboro,
              ]}
            >
              {/* <Icon name="search-normal" size={CONSTANTS.Width16} color="#797979" /> */}

              <TextInput
                style={[
                  Styles.flexOne,
                  Styles.height40,
                  Styles.fontSize12,
                  Styles.rubikRegular,
                  Styles.colorBlack,
                ]}
                allowFontScaling={false}
                value={searchQuery}
                ref={searchRef}
                returnKeyType="done"
                keyboardType="default"
                placeholder="Search by country name"
                placeholderTextColor={COLORS.GREY_OPACITY_80}
                cursorColor={COLORS.PRIMARY_COLOR}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onSubmitEditing={() => searchRef.current?.blur()}
                onChangeText={_handleSearch}
              />
            </View>

            <FlatList
              data={countriesList}
              keyExtractor={(item, i) => `country-${item.id}-${i}`}
              showsVerticalScrollIndicator={false}
              bounces={false}
              keyboardShouldPersistTaps
              renderItem={({ item }) => {
                const isSelected = countryCode === item.country_code;
                return (
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[
                      Styles.row,
                      Styles.spaceBetween,
                      Styles.alignItemsCenter,
                      Styles.paddingVertical10,
                      Styles.borderBottomWidth1,
                      Styles.borderColorDarkGainsboro,
                    ]}
                    onPress={() => _handleSelect(item)}
                  >
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                      <Image
                        source={{ uri: item.flag_image }}
                        resizeMode="contain"
                        style={[
                          Styles.width32,
                          Styles.height22,
                          Styles.borderRadius4,
                          Styles.marginRight8,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.rubikRegular,
                          Styles.fontSize14,
                          Styles.lineHeight21,
                          isSelected ? Styles.colorBrightNavyBlue : Styles.colorBlack,
                        ]}
                        numberOfLines={1}
                      >
                        {item.country_name}({item.country_dial_code})
                      </Text>
                    </View>

                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize14,
                        Styles.lineHeight21,
                        Styles.colorBlack,
                      ]}
                    >
                      {item.country_code}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default CountriesModal;
