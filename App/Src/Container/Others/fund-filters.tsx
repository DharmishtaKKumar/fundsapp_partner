/* File : fund-filters.tsx
 * Description : fund filter
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { BlurView } from '@sbaiahmed1/react-native-blur';
import { PrimaryButton } from '../../Components/Buttons';
import { CustomDatePicker } from '../../Components/TextInputs';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const FundFilters: React.FC = () => {
  const route = useRoute<any>();
  const filters: FilterGroup[] = route.params?.filters ?? [];

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();
  const [activeGroup, setActiveGroup] = useState<FilterGroup>(
    filters[0] ?? { id: 0, title: '', filters: [] },
  );
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(
    route.params?.selectedFilters ?? {
      subFilter: null,
      order_type: null,
      order_status: null,
      date_range: null,
    },
  );

  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);
  const [maxDate, setMaxDate] = useState<Date>();

  useEffect(() => {
    console.log('setMaxDate', setMaxDate);
  }, []);

  const _handleSubFilter = (subId: number) => {
    setSelectedFilters((prev) => ({
      ...prev,
      subFilter: prev.subFilter === subId ? null : subId,
    }));
  };

  //Function to clear all the filters
  const _handleClearAll = () => {
    setSelectedFilters({
      subFilter: null,
      order_status: null,
      order_type: null,
      date_range: null,
    });
  };

  //Function to handle the selected filters
  const _handleSelectedFilter = (filterId: number, group: FilterGroup) => {
    const key = group.key;
    setSelectedFilters((prev) => ({
      ...prev,
      [key]: prev[key] === filterId ? null : filterId,
    }));
  };
  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    if (route.params?.onApply) {
      route.params.onApply(selectedFilters); // ✅ call parent callback
    }
    navigation.goBack();
  };

  const renderSubFilters = (item: FilterOption) => {
    const subItems: SubFilter[] = item.equity_types || item.debt_type || item.hybird_type || [];

    if (!subItems.length) return null;

    return (
      <View style={[Styles.marginLeft40]}>
        {subItems.map((sub) => {
          const isSelected = selectedFilters.subFilter === sub.id;
          return (
            <TouchableOpacity
              key={sub.id}
              activeOpacity={CONSTANTS.activeOpacity}
              style={[Styles.rowCenter, Styles.paddingVertical8]}
              onPress={() => _handleSubFilter(sub.id)}
            >
              <Icon
                name={isSelected ? 'selected-square-2' : 'unselect-square'}
                size={CONSTANTS.Width20}
                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                style={[Styles.marginRight4]}
              />
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  isSelected ? Styles.colorPrimary : Styles.colorCynder,
                ]}
              >
                {sub.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <View
      style={[Styles.flexOne, Styles.backgroundColorWhiteOpacity10, Styles.justifyFlexEnd]}
      edges={myEdges}
    >
      <BlurView
        style={[Styles.positionAbsolute]}
        blurType="light"
        blurAmount={1}
        reducedTransparencyFallbackColor="white"
      />
      <View
        style={[Styles.backgroundColorWhiteOpacity10, { maxHeight: '60%' }, Styles.justifyFlexEnd]}
      >
        <View
          style={[
            {
              width: '100%',
            },

            Styles.borderWidth1,
            Styles.borderColorWhite,
            Styles.fullWidth,
            Styles.borderTopRightRadius32,
            Styles.borderTopLeftRadius32,
            Styles.backgroundColorPureWhite,
            Styles.padding16,
          ]}
        >
          <View
            style={[
              Styles.alignSelfCenter,
              Styles.height1,
              Styles.backgroundColorLightishSilver,
              Styles.Width72,
              Styles.marginBottom8,
            ]}
          />
          <View style={[Styles.rowCenter, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikMedium,
                Styles.colorCynder,
              ]}
            >
              Filters
            </Text>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _handleClearAll()}
            >
              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorPrimary,
                  Styles.dottedUnderlinePrimary,
                ]}
              >
                Clear All
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              Styles.height1,
              Styles.backgroundColorLightSilver,
              Styles.marginTop16,
              Styles.marginHorizontalMinus16,
            ]}
          />
          <View style={[Styles.row]}>
            <View style={[Styles.width132, Styles.marginLeftMinus16]}>
              <FlatList
                data={route.params.filters}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                  console.log('item:', item);

                  const isActive = item.id === activeGroup.id;
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      style={[
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical16,
                        isActive && Styles.backgroundColorPrimaryOpacity30,
                      ]}
                      onPress={() => setActiveGroup(item)}
                    >
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.rubikRegular,
                          isActive ? Styles.colorPrimary : Styles.colorCynder,
                        ]}
                      >
                        {item.title}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
            <View style={[Styles.width1, Styles.backgroundColorLightSilver]} />

            <View style={[Styles.width220]}>
              <FlatList
                data={activeGroup.filters}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                  const isSelected = selectedFilters[activeGroup.key] === item.id;

                  return (
                    <View>
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical16,
                          Styles.rowCenter,
                          Styles.spaceBetween,
                        ]}
                        // onPress={() => setSelectedFilter(item, activeGroup)}
                        onPress={() => _handleSelectedFilter(item.id, activeGroup)}
                      >
                        <View style={[Styles.rowCenter]}>
                          {activeGroup.title == 'Date range' ? (
                            <Icon
                              name={isSelected ? 'selected-circle' : 'un-selected-circle'}
                              size={CONSTANTS.Width20}
                              color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                              style={[Styles.marginRight4]}
                            />
                          ) : (
                            <Icon
                              name={isSelected ? 'selected-square-2' : 'unselect-square'}
                              size={CONSTANTS.Width20}
                              color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                              style={[Styles.marginRight4]}
                            />
                          )}
                          <Text
                            style={[
                              Styles.fontSize14,
                              Styles.lineHeight24,
                              Styles.rubikRegular,
                              Styles.colorCynder,
                            ]}
                          >
                            {item.name}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View>
                        {isSelected && item.name == 'Custom' && (
                          <View style={[Styles.marginRight8, Styles.marginLeft20]}>
                            <CustomDatePicker
                              label="From"
                              isMandatory={true}
                              value={fromDate}
                              minDate={null}
                              type={2}
                              error={''}
                              maxDate={maxDate}
                              onConfirm={(val) => setFromDate(val)}
                            />
                            <View style={[Styles.paddingTop10]}>
                              <CustomDatePicker
                                label="To"
                                isMandatory={true}
                                value={toDate}
                                type={2}
                                minDate={fromDate}
                                maxDate={maxDate}
                                error={''}
                                disabled={fromDate == null}
                                onConfirm={(val) => setToDate(val)}
                              />
                            </View>
                          </View>
                        )}
                      </View>
                      {/* Show SubFilters if exist and selected */}
                      {isSelected && renderSubFilters(item)}
                    </View>
                  );
                }}
              />
            </View>
          </View>
        </View>

        <View
          style={[Styles.height1, Styles.marginHorizontalMinus16, Styles.backgroundColorPureWhite]}
        />

        <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom12]}>
          <PrimaryButton
            disabled={false}
            is_both={false}
            onPress={() => _handlePrimaryButton()}
            label={'Apply'}
          />
        </View>
      </View>
    </View>
  );
};

export default FundFilters;
