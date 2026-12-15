/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** @example {"name":"Jane Doe","email":"jane@example.com","password":"supersecret","username":"jane.doe","firstName":"Jane","lastName":"Doe"} */
export interface V1AuthSignUpEmailCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane Doe"
   */
  name: string;
  /**
   * @format email
   * @example "jane@example.com"
   */
  email: string;
  /**
   * @minLength 3
   * @maxLength 30
   * @pattern ^[a-zA-Z0-9_.]+$
   * @example "jane.doe"
   */
  username?: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane"
   */
  firstName: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Doe"
   */
  lastName: string;
  /**
   * @minLength 8
   * @maxLength 128
   * @example "supersecret"
   */
  password: string;
}

export interface V1AuthSignInEmailCreatePayload {
  /**
   * @format email
   * @example "jane@example.com"
   */
  email: string;
  /**
   * @minLength 1
   * @example "supersecret"
   */
  password: string;
  /** @example true */
  rememberMe?: boolean;
}

export interface V1AuthChangePasswordCreatePayload {
  /**
   * @minLength 1
   * @example "supersecret"
   */
  currentPassword: string;
  /**
   * @minLength 8
   * @maxLength 128
   * @example "newsupersecret"
   */
  newPassword: string;
  /** @example true */
  revokeOtherSessions?: boolean;
}

export interface V1AuthSessionsRevokeCreatePayload {
  /**
   * @minLength 1
   * @example "Wh0fDRL1FdLndBQeWy87hm2WcgHYYLGi"
   */
  id: string;
}

export interface V1AuthAccountCreatePayload {
  /** @example {"name":"Jane Doe","email":"jane@example.com","password":"supersecret","username":"jane.doe","firstName":"Jane","lastName":"Doe"} */
  user: {
    /**
     * @minLength 1
     * @maxLength 100
     * @example "Jane Doe"
     */
    name: string;
    /**
     * @format email
     * @example "jane@example.com"
     */
    email: string;
    /**
     * @minLength 3
     * @maxLength 30
     * @pattern ^[a-zA-Z0-9_.]+$
     * @example "jane.doe"
     */
    username?: string;
    /**
     * @minLength 1
     * @maxLength 100
     * @example "Jane"
     */
    firstName: string;
    /**
     * @minLength 1
     * @maxLength 100
     * @example "Doe"
     */
    lastName: string;
    /**
     * @minLength 8
     * @maxLength 128
     * @example "supersecret"
     */
    password: string;
  };
  organization: {
    /**
     * @minLength 1
     * @maxLength 100
     * @example "Bella Vista"
     */
    name: string;
    logo?: string | null;
    description?: string | null;
  };
  workspace?: {
    /**
     * @minLength 1
     * @maxLength 100
     */
    name?: string;
    description?: string | null;
  };
}

export interface V1WorkspaceOrdersPublicDetailParams {
  /** @format uuid */
  token: string;
}

export interface V1OrganizationsDetailParams {
  /** @format uuid */
  id: string;
}

export interface V1OrganizationsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  logo?: string | null;
  description?: string | null;
}

export interface V1OrganizationsPartialUpdateParams {
  /** @format uuid */
  id: string;
}

export interface V1OrganizationsMembersListParams {
  /** @format uuid */
  id: string;
}

export interface V1OrganizationsLogoUpdatePayload {
  /** @format binary */
  logo: File;
}

export interface V1OrganizationsLogoUpdateParams {
  /** @format uuid */
  id: string;
}

export interface V1OrganizationsMembersPartialUpdatePayload {
  role: "owner" | "admin" | "member";
}

export interface V1OrganizationsMembersPartialUpdateParams {
  /** @format uuid */
  id: string;
  /** @format uuid */
  memberId: string;
}

export interface V1OrganizationsMembersDeleteParams {
  /** @format uuid */
  id: string;
  /** @format uuid */
  memberId: string;
}

export interface V1OrganizationsAccountCreatePayload {
  organization: {
    /**
     * @minLength 1
     * @maxLength 100
     */
    name: string;
    logo?: string | null;
    description?: string | null;
  };
  workspace?: {
    /**
     * @minLength 1
     * @maxLength 100
     */
    name?: string;
    description?: string | null;
  };
}

export interface V1UsersInfoPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane Doe"
   */
  name?: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane"
   */
  firstName?: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Doe"
   */
  lastName?: string;
  /**
   * @minLength 3
   * @maxLength 30
   * @pattern ^[a-zA-Z0-9_.]+$
   * @example "jane.doe"
   */
  username?: string;
  image?: string | null;
}

export interface V1UsersImageUpdatePayload {
  /** @format binary */
  image: File;
}

export interface V1WorkspacesCreatePayload {
  /** @format uuid */
  organizationId: string;
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  description?: string | null;
}

export interface V1WorkspacesDetailParams {
  /** @format uuid */
  id: string;
}

export interface V1WorkspacesPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  description?: string | null;
  /**
   * @pattern ^[A-Z]{3}$
   * @example "EUR"
   */
  currency?: string;
  /** @example "America/New_York" */
  timezone?: string;
  /**
   * @pattern ^([01]\d|2[0-3]):[0-5]\d$
   * @example "04:00"
   */
  businessDayBoundary?: string;
}

export interface V1WorkspacesPartialUpdateParams {
  /** @format uuid */
  id: string;
}

export interface V1WorkspacesMembersListParams {
  /** @format uuid */
  id: string;
}

export interface V1WorkspacesMembersCreatePayload {
  /** @minLength 1 */
  userId: string;
  role?: "admin" | "member";
}

export interface V1WorkspacesMembersCreateParams {
  /** @format uuid */
  id: string;
}

export interface V1WorkspacesMembersMeDeleteParams {
  /** @format uuid */
  id: string;
}

export interface V1WorkspacesMembersPartialUpdatePayload {
  role: "admin" | "member";
}

export interface V1WorkspacesMembersPartialUpdateParams {
  /** @format uuid */
  id: string;
  /** @format uuid */
  memberId: string;
}

export interface V1WorkspacesMembersDeleteParams {
  /** @format uuid */
  id: string;
  /** @format uuid */
  memberId: string;
}

export interface V1InvitationsListParams {
  status?: "pending" | "accepted" | "declined" | "expired" | "revoked";
}

export interface V1OrganizationsInvitationsAcceptCreateParams {
  /** @format uuid */
  organizationId: string;
  /** @format uuid */
  invitationId: string;
}

export interface V1OrganizationsInvitationsDeclineCreateParams {
  /** @format uuid */
  organizationId: string;
  /** @format uuid */
  invitationId: string;
}

export interface V1OrganizationInvitationsListParams {
  status?: "pending" | "accepted" | "declined" | "expired" | "revoked";
}

export interface V1OrganizationInvitationsCreatePayload {
  /**
   * @format email
   * @maxLength 255
   */
  invitedUserEmail: string;
}

export interface V1OrganizationInvitationsRevokeCreateParams {
  /** @format uuid */
  invitationId: string;
}

/** @example {"name":"Jane Doe","email":"jane@example.com","password":"supersecret","username":"jane.doe","firstName":"Jane","lastName":"Doe","workspaceId":"f47ac10b-58cc-4372-a567-0e02b2c3d479"} */
export interface V1OrganizationUsersCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane Doe"
   */
  name: string;
  /**
   * @format email
   * @example "jane@example.com"
   */
  email: string;
  /**
   * @minLength 3
   * @maxLength 30
   * @pattern ^[a-zA-Z0-9_.]+$
   * @example "jane.doe"
   */
  username?: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Jane"
   */
  firstName: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "Doe"
   */
  lastName: string;
  /**
   * @minLength 8
   * @maxLength 128
   * @example "supersecret"
   */
  password: string;
  /**
   * Optional workspace of the active organization; the created user is added to it as a plain member.
   * @format uuid
   * @example "f47ac10b-58cc-4372-a567-0e02b2c3d479"
   */
  workspaceId?: string;
}

export interface V1WorkspaceCatalogCategoriesReorderPartialUpdatePayload {
  /** @minItems 1 */
  categoryIds: string[];
}

export interface V1WorkspaceCatalogCategoriesCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  description?: string | null;
}

export interface V1WorkspaceCatalogCategoriesPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  description?: string | null;
  isActive?: boolean;
}

export interface V1WorkspaceCatalogCategoriesPartialUpdateParams {
  /** @format uuid */
  categoryId: string;
}

export interface V1WorkspaceCatalogCategoriesDeleteParams {
  /** @format uuid */
  categoryId: string;
}

export interface V1WorkspaceCatalogTaxClassesCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /** @min 0 */
  rate: number;
  isDefault?: boolean;
}

export interface V1WorkspaceCatalogTaxClassesPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @min 0 */
  rate?: number;
  isDefault?: boolean;
}

export interface V1WorkspaceCatalogTaxClassesPartialUpdateParams {
  /** @format uuid */
  taxClassId: string;
}

export interface V1WorkspaceCatalogTaxClassesDeleteParams {
  /** @format uuid */
  taxClassId: string;
}

export interface V1WorkspaceCatalogStationsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
}

export interface V1WorkspaceCatalogStationsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @min 0 */
  position?: number;
}

export interface V1WorkspaceCatalogStationsPartialUpdateParams {
  /** @format uuid */
  stationId: string;
}

export interface V1WorkspaceCatalogStationsDeleteParams {
  /** @format uuid */
  stationId: string;
}

export interface V1WorkspaceCatalogItemsListParams {
  /** @format uuid */
  categoryId?: string;
  /**
   * Filter by the is_active flag: true or false.
   * @example "true"
   */
  active?: "true" | "false";
  /**
   * @minLength 1
   * @maxLength 100
   */
  q?: string;
  /**
   * @min 1
   * @max 100
   */
  limit?: number;
  /** @min 0 */
  offset?: number | null;
}

export interface V1WorkspaceCatalogItemsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  description?: string | null;
  /** @format uuid */
  categoryId?: string | null;
  /**
   * @min 0
   * @example 1250
   */
  basePrice: number;
  /** @format uuid */
  taxClassId?: string | null;
  /** @format uuid */
  stationId?: string | null;
}

export interface V1WorkspaceCatalogItemsDetailParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  description?: string | null;
  /**
   * @min 0
   * @example 1500
   */
  basePrice?: number;
  /** @format uuid */
  categoryId?: string | null;
  /** @format uuid */
  taxClassId?: string | null;
  /** @format uuid */
  stationId?: string | null;
  isActive?: boolean;
}

export interface V1WorkspaceCatalogItemsPartialUpdateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsDeleteParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsImageUpdatePayload {
  /** @format binary */
  image: File;
}

export interface V1WorkspaceCatalogItemsImageUpdateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsSoldOutCreatePayload {
  /** @format date-time */
  until?: string | null;
}

export interface V1WorkspaceCatalogItemsSoldOutCreateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsSoldOutDeleteParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsVariantsListParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsVariantsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /** @example 200 */
  priceDelta: number;
  isDefault?: boolean;
}

export interface V1WorkspaceCatalogItemsVariantsCreateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsVariantsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @example 400 */
  priceDelta?: number;
  isDefault?: boolean;
}

export interface V1WorkspaceCatalogItemsVariantsPartialUpdateParams {
  /** @format uuid */
  itemId: string;
  /** @format uuid */
  variantId: string;
}

export interface V1WorkspaceCatalogItemsVariantsDeleteParams {
  /** @format uuid */
  itemId: string;
  /** @format uuid */
  variantId: string;
}

export interface V1WorkspaceCatalogModifierGroupsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /** @min 0 */
  minSelects?: number;
  /** @min 0 */
  maxSelects?: number | null;
}

export interface V1WorkspaceCatalogModifierGroupsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @min 0 */
  minSelects?: number;
  /** @min 0 */
  maxSelects?: number | null;
  isActive?: boolean;
}

export interface V1WorkspaceCatalogModifierGroupsPartialUpdateParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsDeleteParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersListParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /** @example 100 */
  priceDelta: number;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersCreateParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @example 200 */
  priceDelta?: number;
  isActive?: boolean;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersPartialUpdateParams {
  /** @format uuid */
  groupId: string;
  /** @format uuid */
  modifierId: string;
}

export interface V1WorkspaceCatalogModifierGroupsModifiersDeleteParams {
  /** @format uuid */
  groupId: string;
  /** @format uuid */
  modifierId: string;
}

export interface V1WorkspaceCatalogModifierGroupsChildrenListParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsChildrenCreatePayload {
  /** @format uuid */
  childGroupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsChildrenCreateParams {
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogModifierGroupsChildrenDeleteParams {
  /** @format uuid */
  groupId: string;
  /** @format uuid */
  childGroupId: string;
}

export interface V1WorkspaceCatalogItemsModifierGroupsListParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsModifierGroupsCreatePayload {
  /** @format uuid */
  modifierGroupId: string;
}

export interface V1WorkspaceCatalogItemsModifierGroupsCreateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsModifierGroupsDeleteParams {
  /** @format uuid */
  itemId: string;
  /** @format uuid */
  groupId: string;
}

export interface V1WorkspaceCatalogItemsAvailabilityListParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsAvailabilityCreatePayload {
  /** @minItems 1 */
  daysOfWeek: number[];
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  startTime: string;
  /** @pattern ^([01]\d|2[0-3]):[0-5]\d$ */
  endTime: string;
  /** @pattern ^\d{4}-\d{2}-\d{2}$ */
  effectiveFrom?: string | null;
  /** @pattern ^\d{4}-\d{2}-\d{2}$ */
  effectiveUntil?: string | null;
}

export interface V1WorkspaceCatalogItemsAvailabilityCreateParams {
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceCatalogItemsAvailabilityDeleteParams {
  /** @format uuid */
  itemId: string;
  /** @format uuid */
  windowId: string;
}

export interface V1WorkspaceInventoryIngredientsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  baseUnit: "gram" | "ml" | "each";
  /**
   * @min 0
   * @default 0
   */
  costPerBaseUnit?: number;
  /** @format uuid */
  supplierId?: string | null;
}

export interface V1WorkspaceInventoryIngredientsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  baseUnit?: "gram" | "ml" | "each";
  /** @min 0 */
  costPerBaseUnit?: number;
  /** @format uuid */
  supplierId?: string | null;
  isActive?: boolean;
}

export interface V1WorkspaceInventoryIngredientsPartialUpdateParams {
  /** @format uuid */
  ingredientId: string;
}

export interface V1WorkspaceInventoryIngredientsDeleteParams {
  /** @format uuid */
  ingredientId: string;
}

export interface V1WorkspaceInventoryUnitConversionsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 50
   */
  fromUnit: string;
  /**
   * @minLength 1
   * @maxLength 50
   */
  toUnit: string;
  /**
   * @min 0
   * @exclusiveMin true
   */
  factor: number;
}

export interface V1WorkspaceInventoryUnitConversionsDeleteParams {
  /** @format uuid */
  conversionId: string;
}

export interface V1WorkspaceInventoryStockListParams {
  belowPar?: "true" | "false";
}

export interface V1WorkspaceInventoryWasteCreatePayload {
  /** @format uuid */
  ingredientId: string;
  /**
   * @min 0
   * @exclusiveMin true
   */
  quantity: number;
  /**
   * @minLength 1
   * @maxLength 50
   */
  unit: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  reason: string;
}

export interface V1WorkspaceInventoryAdjustmentsCreatePayload {
  /** @format uuid */
  ingredientId: string;
  quantity: number;
  /**
   * @minLength 1
   * @maxLength 50
   */
  unit: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  reason: string;
}

export interface V1WorkspaceInventorySuppliersCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /**
   * @format email
   * @maxLength 255
   */
  email?: string | null;
  /**
   * @minLength 1
   * @maxLength 50
   */
  phone?: string | null;
  notes?: string | null;
}

export interface V1WorkspaceInventorySuppliersPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /**
   * @format email
   * @maxLength 255
   */
  email?: string | null;
  /**
   * @minLength 1
   * @maxLength 50
   */
  phone?: string | null;
  notes?: string | null;
  isActive?: boolean;
}

export interface V1WorkspaceInventorySuppliersPartialUpdateParams {
  /** @format uuid */
  supplierId: string;
}

export interface V1WorkspaceInventoryPurchaseOrdersCreatePayload {
  /** @format uuid */
  supplierId: string;
  /** @format date-time */
  expectedAt?: string | null;
  /**
   * @minLength 1
   * @maxLength 100
   */
  reference?: string | null;
  /** @minItems 1 */
  lines: {
    /** @format uuid */
    ingredientId: string;
    /**
     * @min 0
     * @exclusiveMin true
     */
    quantity: number;
    /**
     * @minLength 1
     * @maxLength 50
     */
    unit: string;
    /** @min 0 */
    unitCost: number;
  }[];
}

export interface V1WorkspaceInventoryPurchaseOrdersDetailParams {
  /** @format uuid */
  purchaseOrderId: string;
}

export interface V1WorkspaceInventoryPurchaseOrdersSendCreateParams {
  /** @format uuid */
  purchaseOrderId: string;
}

export interface V1WorkspaceInventoryPurchaseOrdersReceiveCreatePayload {
  /** @minItems 1 */
  lines: {
    /** @format uuid */
    lineId: string;
    /**
     * @min 0
     * @exclusiveMin true
     */
    quantity: number;
  }[];
}

export interface V1WorkspaceInventoryPurchaseOrdersReceiveCreateParams {
  /** @format uuid */
  purchaseOrderId: string;
}

export interface V1WorkspaceInventoryPurchaseOrdersCloseCreateParams {
  /** @format uuid */
  purchaseOrderId: string;
}

export interface V1WorkspaceInventoryPurchaseOrdersCancelCreateParams {
  /** @format uuid */
  purchaseOrderId: string;
}

export interface V1WorkspaceInventoryRecipesListParams {
  /** @format uuid */
  menuItemId?: string;
  /** @format uuid */
  variantId?: string;
}

export interface V1WorkspaceInventoryRecipesCreatePayload {
  /** @format uuid */
  menuItemId: string;
  /** @format uuid */
  variantId?: string | null;
  /**
   * @min 0
   * @exclusiveMin true
   */
  yieldQty: number;
  /** @minItems 1 */
  ingredients: {
    /** @format uuid */
    ingredientId: string;
    /**
     * @min 0
     * @exclusiveMin true
     */
    quantity: number;
    /**
     * @minLength 1
     * @maxLength 50
     */
    unit: string;
    /**
     * @min 0
     * @max 100
     */
    wastePercent?: number;
  }[];
}

export interface V1WorkspaceInventoryRecipesDetailParams {
  /**
   * @min 0
   * @exclusiveMin true
   */
  version?: number;
  /** @format uuid */
  recipeId: string;
}

export interface V1WorkspaceInventoryRecipesPartialUpdatePayload {
  /**
   * @min 0
   * @exclusiveMin true
   */
  yieldQty?: number;
  /** @format uuid */
  variantId?: string | null;
  ingredients?: {
    /** @format uuid */
    ingredientId: string;
    /**
     * @min 0
     * @exclusiveMin true
     */
    quantity: number;
    /**
     * @minLength 1
     * @maxLength 50
     */
    unit: string;
    /**
     * @min 0
     * @max 100
     */
    wastePercent?: number;
  }[];
}

export interface V1WorkspaceInventoryRecipesPartialUpdateParams {
  /** @format uuid */
  recipeId: string;
}

export interface V1WorkspaceInventoryModifiersIngredientsUpdatePayload {
  links: {
    /** @format uuid */
    ingredientId: string;
    /**
     * @min 0
     * @exclusiveMin true
     */
    quantity: number;
    /**
     * @minLength 1
     * @maxLength 50
     */
    unit: string;
  }[];
}

export interface V1WorkspaceInventoryModifiersIngredientsUpdateParams {
  /** @format uuid */
  modifierId: string;
}

export interface V1WorkspaceInventoryCountsCompleteCreatePayload {
  /** @minItems 1 */
  lines: {
    /** @format uuid */
    ingredientId: string;
    /** @min 0 */
    quantity: number;
    /**
     * @minLength 1
     * @maxLength 50
     */
    unit: string;
  }[];
}

export interface V1WorkspaceInventoryCountsCompleteCreateParams {
  /** @format uuid */
  countId: string;
}

export interface V1WorkspaceInventoryParLevelsUpdatePayload {
  /** @minItems 1 */
  levels: {
    /** @format uuid */
    ingredientId: string;
    /** @min 0 */
    parQuantity: number;
    /** @min 0 */
    reorderThreshold: number;
  }[];
}

export interface V1WorkspaceFloorSectionsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /** @min 0 */
  position?: number;
}

export interface V1WorkspaceFloorSectionsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
  /** @min 0 */
  position?: number;
}

export interface V1WorkspaceFloorSectionsPartialUpdateParams {
  /** @format uuid */
  sectionId: string;
}

export interface V1WorkspaceFloorSectionsDeleteParams {
  /** @format uuid */
  sectionId: string;
}

export interface V1WorkspaceFloorTablesCreatePayload {
  /**
   * @minLength 1
   * @maxLength 50
   */
  name: string;
  /** @min 1 */
  seatCount: number;
  /** @format uuid */
  sectionId?: string | null;
  posX?: number | null;
  posY?: number | null;
}

export interface V1WorkspaceFloorTablesDetailParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorTablesPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 50
   */
  name?: string;
  /** @min 1 */
  seatCount?: number;
  /** @format uuid */
  sectionId?: string | null;
  posX?: number | null;
  posY?: number | null;
}

export interface V1WorkspaceFloorTablesPartialUpdateParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorTablesDeleteParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorLayoutUpdatePayload {
  /** @minItems 1 */
  tables: {
    /** @format uuid */
    tableId: string;
    posX: number;
    posY: number;
  }[];
}

export interface V1WorkspaceFloorTablesStateCreatePayload {
  to: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
  /**
   * @minLength 1
   * @maxLength 500
   */
  reason?: string;
}

export interface V1WorkspaceFloorTablesStateCreateParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorTablesSeatCreatePayload {
  /** @min 1 */
  partySize: number;
  /**
   * @minLength 1
   * @maxLength 500
   */
  reason?: string;
}

export interface V1WorkspaceFloorTablesSeatCreateParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorTablesMergeCreatePayload {
  /** @minItems 1 */
  childTableIds: string[];
}

export interface V1WorkspaceFloorTablesMergeCreateParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorTablesSplitCreateParams {
  /** @format uuid */
  tableId: string;
}

export interface V1WorkspaceFloorReservationsCreatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  guestName: string;
  /**
   * @minLength 1
   * @maxLength 30
   */
  guestPhone?: string | null;
  /** @min 1 */
  partySize: number;
  /** @format date-time */
  scheduledFor: string;
  /** @format uuid */
  tableId?: string | null;
  /** @maxLength 2000 */
  notes?: string | null;
}

export interface V1WorkspaceFloorReservationsDetailParams {
  /** @format uuid */
  reservationId: string;
}

export interface V1WorkspaceFloorReservationsPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 100
   */
  guestName?: string;
  /**
   * @minLength 1
   * @maxLength 30
   */
  guestPhone?: string | null;
  /** @min 1 */
  partySize?: number;
  /** @format date-time */
  scheduledFor?: string;
  /** @format uuid */
  tableId?: string | null;
  /** @maxLength 2000 */
  notes?: string | null;
  status?: "confirmed" | "cancelled" | "no_show";
}

export interface V1WorkspaceFloorReservationsPartialUpdateParams {
  /** @format uuid */
  reservationId: string;
}

export interface V1WorkspaceFloorReservationsDeleteParams {
  /** @format uuid */
  reservationId: string;
}

export interface V1WorkspaceFloorReservationsSeatCreatePayload {
  /** @format uuid */
  tableId: string;
  overrideCapacity?: boolean;
  /**
   * @minLength 1
   * @maxLength 500
   */
  reason?: string;
}

export interface V1WorkspaceFloorReservationsSeatCreateParams {
  /** @format uuid */
  reservationId: string;
}

export interface V1WorkspaceOrdersListParams {
  status?: "draft" | "open" | "in_progress" | "completed" | "cancelled";
  type?: "dine_in" | "takeaway" | "delivery";
  /** @format uuid */
  tableId?: string;
}

export interface V1WorkspaceOrdersCreatePayload {
  type: "dine_in" | "takeaway" | "delivery";
  /** @format uuid */
  tableId?: string | null;
  /**
   * @minLength 1
   * @maxLength 100
   */
  customerName?: string | null;
  /**
   * @minLength 1
   * @maxLength 30
   */
  customerPhone?: string | null;
  /** @maxLength 2000 */
  notes?: string | null;
}

export interface V1WorkspaceOrdersDetailParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersPlaceCreatePayload {
  /** @min 1 */
  version: number;
}

export interface V1WorkspaceOrdersPlaceCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersCancelCreatePayload {
  /** @min 1 */
  version: number;
}

export interface V1WorkspaceOrdersCancelCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersCustomerCreatePayload {
  /** @min 1 */
  version: number;
  /**
   * @minLength 1
   * @maxLength 100
   */
  customerName?: string | null;
  /**
   * @minLength 1
   * @maxLength 30
   */
  customerPhone?: string | null;
}

export interface V1WorkspaceOrdersCustomerCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersNotesCreatePayload {
  /** @min 1 */
  version: number;
  /** @maxLength 2000 */
  notes?: string | null;
}

export interface V1WorkspaceOrdersNotesCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersItemsCreatePayload {
  /** @min 1 */
  version: number;
  /** @minItems 1 */
  items: {
    /** @format uuid */
    menuItemId: string;
    /** @format uuid */
    variantId?: string | null;
    modifierIds?: string[] | null;
    /**
     * @min 1
     * @max 999
     */
    quantity: number;
    /** @min 1 */
    seatNumber?: number | null;
    /** @maxLength 500 */
    note?: string | null;
    /** @format uuid */
    courseId?: string | null;
  }[];
}

export interface V1WorkspaceOrdersItemsCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersItemsPartialUpdatePayload {
  /** @min 1 */
  version: number;
  /**
   * @min 1
   * @max 999
   */
  quantity?: number;
  /** @min 1 */
  seatNumber?: number | null;
  /** @maxLength 500 */
  note?: string | null;
}

export interface V1WorkspaceOrdersItemsPartialUpdateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  lineItemId: string;
}

export interface V1WorkspaceOrdersItemsDeletePayload {
  /** @min 1 */
  version: number;
}

export interface V1WorkspaceOrdersItemsDeleteParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  lineItemId: string;
}

export interface V1WorkspaceOrdersItemsVoidCreatePayload {
  /** @min 1 */
  version: number;
  /**
   * @minLength 1
   * @maxLength 255
   */
  reason: string;
}

export interface V1WorkspaceOrdersItemsVoidCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  lineItemId: string;
}

export interface V1WorkspaceOrdersItemsCompCreatePayload {
  /** @min 1 */
  version: number;
  /**
   * @minLength 1
   * @maxLength 255
   */
  reason: string;
}

export interface V1WorkspaceOrdersItemsCompCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  lineItemId: string;
}

export interface V1WorkspaceOrdersCoursesCreatePayload {
  /** @min 1 */
  version: number;
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
}

export interface V1WorkspaceOrdersCoursesCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersCoursesFireCreatePayload {
  /** @min 1 */
  version: number;
}

export interface V1WorkspaceOrdersCoursesFireCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  courseId: string;
}

export interface V1WorkspaceOrdersDiscountsCreatePayload {
  /** @min 1 */
  version: number;
  /** @format uuid */
  checkId?: string;
  type: "percent" | "amount";
  /** @min 1 */
  value: number;
  /**
   * @minLength 1
   * @maxLength 255
   */
  reason: string;
}

export interface V1WorkspaceOrdersDiscountsCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersChecksCreatePayload {
  /** @min 1 */
  version: number;
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
}

export interface V1WorkspaceOrdersChecksCreateParams {
  /** @format uuid */
  orderId: string;
}

export interface V1WorkspaceOrdersChecksSplitCreatePayload {
  /** @min 1 */
  version: number;
  /** @minItems 1 */
  lineItemIds: string[];
  /**
   * @minLength 1
   * @maxLength 100
   */
  name?: string;
}

export interface V1WorkspaceOrdersChecksSplitCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  checkId: string;
}

export interface V1WorkspaceOrdersChecksMergeCreatePayload {
  /** @min 1 */
  version: number;
  /** @format uuid */
  otherCheckId: string;
}

export interface V1WorkspaceOrdersChecksMergeCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  checkId: string;
}

export interface V1WorkspaceOrdersItemsTransferCreatePayload {
  /** @min 1 */
  version: number;
  /** @format uuid */
  targetOrderId: string;
}

export interface V1WorkspaceOrdersItemsTransferCreateParams {
  /** @format uuid */
  orderId: string;
  /** @format uuid */
  lineItemId: string;
}

export interface V1WorkspaceKitchenTicketsListParams {
  /** @format uuid */
  stationId?: string;
  state?: "queued" | "preparing" | "ready" | "served" | "recalled";
}

export interface V1WorkspaceKitchenTicketsStartCreateParams {
  /** @format uuid */
  ticketId: string;
}

export interface V1WorkspaceKitchenTicketsBumpCreateParams {
  /** @format uuid */
  ticketId: string;
}

export interface V1WorkspaceKitchenTicketsRecallCreateParams {
  /** @format uuid */
  ticketId: string;
}

export interface V1WorkspaceKitchenTicketsItemsStartCreateParams {
  /** @format uuid */
  ticketId: string;
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceKitchenTicketsItemsBumpCreateParams {
  /** @format uuid */
  ticketId: string;
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceKitchenTicketsItemsRerouteCreatePayload {
  /** @format uuid */
  stationId: string;
}

export interface V1WorkspaceKitchenTicketsItemsRerouteCreateParams {
  /** @format uuid */
  ticketId: string;
  /** @format uuid */
  itemId: string;
}

export interface V1WorkspaceActivityListParams {
  /**
   * @minLength 1
   * @maxLength 64
   */
  entityType?: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  entityId?: string;
  /**
   * @min 0
   * @exclusiveMin true
   */
  before?: number;
  /**
   * @min 1
   * @max 100
   */
  limit?: number;
}

export interface V1WorkspaceEventsListParams {
  /** @min 0 */
  since?: number | null;
}

export interface V1WorkspaceWebhooksCreatePayload {
  /**
   * @minLength 1
   * @maxLength 2048
   */
  url: string;
  /** @default [] */
  eventTypes?: (
    | "catalog.category.created"
    | "catalog.category.updated"
    | "catalog.category.archived"
    | "catalog.tax_class.created"
    | "catalog.tax_class.updated"
    | "catalog.tax_class.deleted"
    | "catalog.station.created"
    | "catalog.station.updated"
    | "catalog.station.deleted"
    | "catalog.item.created"
    | "catalog.item.updated"
    | "catalog.item.archived"
    | "catalog.item.sold_out"
    | "catalog.item.restocked"
    | "catalog.item_variant.created"
    | "catalog.item_variant.updated"
    | "catalog.item_variant.deleted"
    | "catalog.modifier_group.created"
    | "catalog.modifier_group.updated"
    | "catalog.modifier_group.archived"
    | "catalog.modifier_group.attached"
    | "catalog.modifier_group.detached"
    | "catalog.modifier_group.nested"
    | "catalog.modifier_group.unnested"
    | "catalog.modifier.created"
    | "catalog.modifier.updated"
    | "catalog.modifier.archived"
    | "catalog.availability_window.created"
    | "catalog.availability_window.deleted"
    | "inventory.ingredient.created"
    | "inventory.ingredient.updated"
    | "inventory.ingredient.archived"
    | "inventory.ingredient.deleted"
    | "inventory.movement.recorded"
    | "inventory.recipe.created"
    | "inventory.recipe.updated"
    | "inventory.modifier_ingredient.updated"
    | "inventory.supplier.created"
    | "inventory.supplier.updated"
    | "inventory.purchase_order.created"
    | "inventory.purchase_order.sent"
    | "inventory.purchase_order.received"
    | "inventory.purchase_order.closed"
    | "inventory.purchase_order.cancelled"
    | "inventory.stock_count.created"
    | "inventory.stock_count.completed"
    | "floor.section.created"
    | "floor.section.updated"
    | "floor.section.archived"
    | "floor.table.created"
    | "floor.table.updated"
    | "floor.table.archived"
    | "floor.table.seated"
    | "floor.table.state_changed"
    | "floor.table.merged"
    | "floor.table.split"
    | "floor.reservation.created"
    | "floor.reservation.updated"
    | "floor.reservation.confirmed"
    | "floor.reservation.seated"
    | "floor.reservation.cancelled"
    | "floor.reservation.no_show"
    | "floor.reservation.deleted"
    | "order.created"
    | "order.updated"
    | "order.placed"
    | "order.cancelled"
    | "order.completed"
    | "order.item.added"
    | "order.item.edited"
    | "order.item.removed"
    | "order.item.voided"
    | "order.item.comped"
    | "order.course.fired"
    | "order.discount.applied"
    | "order.check.created"
    | "order.check.split"
    | "order.check.merged"
    | "order.check.updated"
    | "kitchen.ticket.created"
    | "kitchen.ticket.updated"
    | "kitchen.ticket.ready"
    | "kitchen.ticket.served"
    | "kitchen.ticket.recalled"
  )[];
  isActive?: boolean;
}

export interface V1WorkspaceWebhooksPartialUpdatePayload {
  /**
   * @minLength 1
   * @maxLength 2048
   */
  url?: string;
  eventTypes?: (
    | "catalog.category.created"
    | "catalog.category.updated"
    | "catalog.category.archived"
    | "catalog.tax_class.created"
    | "catalog.tax_class.updated"
    | "catalog.tax_class.deleted"
    | "catalog.station.created"
    | "catalog.station.updated"
    | "catalog.station.deleted"
    | "catalog.item.created"
    | "catalog.item.updated"
    | "catalog.item.archived"
    | "catalog.item.sold_out"
    | "catalog.item.restocked"
    | "catalog.item_variant.created"
    | "catalog.item_variant.updated"
    | "catalog.item_variant.deleted"
    | "catalog.modifier_group.created"
    | "catalog.modifier_group.updated"
    | "catalog.modifier_group.archived"
    | "catalog.modifier_group.attached"
    | "catalog.modifier_group.detached"
    | "catalog.modifier_group.nested"
    | "catalog.modifier_group.unnested"
    | "catalog.modifier.created"
    | "catalog.modifier.updated"
    | "catalog.modifier.archived"
    | "catalog.availability_window.created"
    | "catalog.availability_window.deleted"
    | "inventory.ingredient.created"
    | "inventory.ingredient.updated"
    | "inventory.ingredient.archived"
    | "inventory.ingredient.deleted"
    | "inventory.movement.recorded"
    | "inventory.recipe.created"
    | "inventory.recipe.updated"
    | "inventory.modifier_ingredient.updated"
    | "inventory.supplier.created"
    | "inventory.supplier.updated"
    | "inventory.purchase_order.created"
    | "inventory.purchase_order.sent"
    | "inventory.purchase_order.received"
    | "inventory.purchase_order.closed"
    | "inventory.purchase_order.cancelled"
    | "inventory.stock_count.created"
    | "inventory.stock_count.completed"
    | "floor.section.created"
    | "floor.section.updated"
    | "floor.section.archived"
    | "floor.table.created"
    | "floor.table.updated"
    | "floor.table.archived"
    | "floor.table.seated"
    | "floor.table.state_changed"
    | "floor.table.merged"
    | "floor.table.split"
    | "floor.reservation.created"
    | "floor.reservation.updated"
    | "floor.reservation.confirmed"
    | "floor.reservation.seated"
    | "floor.reservation.cancelled"
    | "floor.reservation.no_show"
    | "floor.reservation.deleted"
    | "order.created"
    | "order.updated"
    | "order.placed"
    | "order.cancelled"
    | "order.completed"
    | "order.item.added"
    | "order.item.edited"
    | "order.item.removed"
    | "order.item.voided"
    | "order.item.comped"
    | "order.course.fired"
    | "order.discount.applied"
    | "order.check.created"
    | "order.check.split"
    | "order.check.merged"
    | "order.check.updated"
    | "kitchen.ticket.created"
    | "kitchen.ticket.updated"
    | "kitchen.ticket.ready"
    | "kitchen.ticket.served"
    | "kitchen.ticket.recalled"
  )[];
  isActive?: boolean;
}

export interface V1WorkspaceWebhooksPartialUpdateParams {
  /**
   * Webhook subscription id
   * @format uuid
   */
  id: string;
}

export interface V1WorkspaceWebhooksDeleteParams {
  /**
   * Webhook subscription id
   * @format uuid
   */
  id: string;
}

export interface V1WorkspaceWebhooksDeliveriesListParams {
  /**
   * @min 0
   * @exclusiveMin true
   */
  before?: number;
  /**
   * @min 1
   * @max 100
   */
  limit?: number;
  /**
   * Webhook subscription id
   * @format uuid
   */
  id: string;
}

export interface V1WorkspaceWebhooksDeliveriesRedeliverCreateParams {
  /**
   * Webhook subscription id
   * @format uuid
   */
  id: string;
  /**
   * Webhook delivery id
   * @format uuid
   */
  deliveryId: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export type ContentType =
  | "application/json"
  | "application/vnd.api+json"
  | "multipart/form-data"
  | "application/x-www-form-urlencoded"
  | "text/plain";

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === "multipart/form-data" &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === "text/plain" &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Restaurant Manager API
 * @version 1.0.0
 *
 * Version 1 API
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description check if api is running
     *
     * @tags health
     * @name V1HealthList
     * @request GET:/api/v1/health
     * @secure
     */
    v1HealthList: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/v1/health`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth
     * @name V1AuthSignUpEmailCreate
     * @summary Sign up with email and password
     * @request POST:/api/v1/auth/sign-up/email
     * @secure
     */
    v1AuthSignUpEmailCreate: (
      data: V1AuthSignUpEmailCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          token: string | null;
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/sign-up/email`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth
     * @name V1AuthSignInEmailCreate
     * @summary Sign in with email and password
     * @request POST:/api/v1/auth/sign-in/email
     * @secure
     */
    v1AuthSignInEmailCreate: (
      data: V1AuthSignInEmailCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          redirect: boolean;
          token: string;
          url?: string;
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/sign-in/email`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Revokes the current auth session and clears the session cookies.
     *
     * @tags auth
     * @name V1AuthSignOutCreate
     * @summary Sign out the current session
     * @request POST:/api/v1/auth/sign-out
     * @secure
     */
    v1AuthSignOutCreate: (params: RequestParams = {}) =>
      this.request<
        {
          success: boolean;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/sign-out`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Requires the current password. With revokeOtherSessions, every other session of the user is revoked while the current one stays signed in.
     *
     * @tags auth
     * @name V1AuthChangePasswordCreate
     * @summary Change the signed in user's password
     * @request POST:/api/v1/auth/change-password
     * @secure
     */
    v1AuthChangePasswordCreate: (
      data: V1AuthChangePasswordCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          token?: string | null;
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/change-password`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the caller's non-expired sessions (one per signed-in device), marking the session that belongs to the current device.
     *
     * @tags auth
     * @name V1AuthSessionsList
     * @summary List the signed in user's active sessions
     * @request GET:/api/v1/auth/sessions
     * @secure
     */
    v1AuthSessionsList: (params: RequestParams = {}) =>
      this.request<
        {
          sessions: {
            /** @example "Wh0fDRL1FdLndBQeWy87hm2WcgHYYLGi" */
            id: string;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /** @format date-time */
            expiresAt: string;
            ipAddress: string | null;
            userAgent: string | null;
            isCurrent: boolean;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/sessions`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Removes an active session (signed-in device) identified by its id. Revoking the current session signs this device out.
     *
     * @tags auth
     * @name V1AuthSessionsRevokeCreate
     * @summary Revoke one of the signed in user's sessions
     * @request POST:/api/v1/auth/sessions/revoke
     * @secure
     */
    v1AuthSessionsRevokeCreate: (
      data: V1AuthSessionsRevokeCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          success: boolean;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/sessions/revoke`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Signs the user up, creates their organization (owner membership included) and a default workspace (admin membership included), then attaches the auth session cookies.
     *
     * @tags auth
     * @name V1AuthAccountCreate
     * @summary Create a user account with an organization and default workspace
     * @request POST:/api/v1/auth/account
     * @secure
     */
    v1AuthAccountCreate: (
      data: V1AuthAccountCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          };
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          };
          workspace: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            description: string | null;
            /** @maxLength 3 */
            currency: string;
            /** @maxLength 64 */
            timezone: string;
            /** @maxLength 5 */
            businessDayBoundary: string;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/auth/account`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Read-only status page for guests: returns the order number, lifecycle status, type, and customer name of the order holding this public token. No authentication — the uuid token is the credential; a wrong or missing token is indistinguishable from no order.
     *
     * @tags orders
     * @name V1WorkspaceOrdersPublicDetail
     * @summary Public order status by token
     * @request GET:/api/v1/workspace/orders/public/{token}
     * @secure
     */
    v1WorkspaceOrdersPublicDetail: (
      { token }: V1WorkspaceOrdersPublicDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            orderNumber: number;
            status: string;
            type: string;
            customerName: string | null;
          } | null;
        },
        any
      >({
        path: `/api/v1/workspace/orders/public/${token}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full permission catalog grouped by level (organization, workspace) and role, derived live from the role-permission maps the API enforces against. Requires a signed-in session; no organization or workspace context.
     *
     * @tags permissions
     * @name V1PermissionsList
     * @summary List every role's granted permissions
     * @request GET:/api/v1/permissions
     * @secure
     */
    v1PermissionsList: (params: RequestParams = {}) =>
      this.request<
        {
          levels: {
            organization: {
              roles: {
                /** Permission strings granted to the role */
                owner?: string[];
                /** Permission strings granted to the role */
                admin?: string[];
                /** Permission strings granted to the role */
                member?: string[];
              };
            };
            workspace: {
              roles: {
                /** Permission strings granted to the role */
                admin?: string[];
                /** Permission strings granted to the role */
                member?: string[];
              };
            };
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/permissions`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the organizations the session user is a member of, newest first. The user id is taken from the session, never from the request.
     *
     * @tags organizations
     * @name V1OrganizationsList
     * @summary List the signed in user's organizations
     * @request GET:/api/v1/organizations
     * @secure
     */
    v1OrganizationsList: (params: RequestParams = {}) =>
      this.request<
        {
          organizations: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the organization and the caller's membership row when it exists and the session user is a member of it. Requests outside the caller's memberships are reported as not found.
     *
     * @tags organizations
     * @name V1OrganizationsDetail
     * @summary Get an organization the signed in user is a member of
     * @request GET:/api/v1/organizations/{id}
     * @secure
     */
    v1OrganizationsDetail: (
      { id }: V1OrganizationsDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          membership: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the name, logo, and/or description. A changed name regenerates the organization slug. Requests outside the caller's memberships are reported as not found; members whose role does not grant organization:update are rejected as forbidden.
     *
     * @tags organizations
     * @name V1OrganizationsPartialUpdate
     * @summary Update an organization the signed in user is a member of
     * @request PATCH:/api/v1/organizations/{id}
     * @secure
     */
    v1OrganizationsPartialUpdate: (
      { id }: V1OrganizationsPartialUpdateParams,
      data: V1OrganizationsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the organization's memberships, oldest join first. Members get each row joined with the organization, the member's user row, and the user who added them (null when unknown); signed-in non-members get a limited view with only each member's firstName, lastName, and email. Unknown organizations are reported as not found.
     *
     * @tags organizations
     * @name V1OrganizationsMembersList
     * @summary List the members of an organization
     * @request GET:/api/v1/organizations/{id}/members
     * @secure
     */
    v1OrganizationsMembersList: (
      { id }: V1OrganizationsMembersListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        | {
            members: {
              member: {
                /** @format uuid */
                id: string;
                /** @format uuid */
                organizationId: string;
                userId: string;
                role: "owner" | "admin" | "member";
                /** @format date-time */
                joinedAt: string;
                addedBy: string | null;
              };
              organization: {
                /** @format uuid */
                id: string;
                /** @maxLength 100 */
                name: string;
                /** @maxLength 150 */
                slug: string;
                logo: string | null;
                description: string | null;
                /** @format date-time */
                createdAt: string;
                /** @format date-time */
                updatedAt: string;
              };
              user: {
                id: string;
                name: string;
                email: string;
                emailVerified: boolean;
                image: string | null;
                /** @format date-time */
                createdAt: string;
                /** @format date-time */
                updatedAt: string;
                username: string | null;
                displayUsername: string | null;
                firstName: string;
                lastName: string;
              };
              addedByUser: {
                id: string;
                name: string;
                email: string;
                emailVerified: boolean;
                image: string | null;
                /** @format date-time */
                createdAt: string;
                /** @format date-time */
                updatedAt: string;
                username: string | null;
                displayUsername: string | null;
                firstName: string;
                lastName: string;
              } | null;
            }[];
          }
        | {
            members: {
              user: {
                firstName: string;
                lastName: string;
                email: string;
              };
            }[];
          },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}/members`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Accepts a multipart form with an image file (png, jpeg, or webp, up to 2 MB), stores it under static/organizations/logos, updates the organization's logo, and deletes the replaced logo file. Requests outside the caller's memberships are reported as not found; members whose role does not grant organization:update are rejected as forbidden.
     *
     * @tags organizations
     * @name V1OrganizationsLogoUpdate
     * @summary Update the logo of an organization the signed in user is a member of
     * @request PUT:/api/v1/organizations/{id}/logo
     * @secure
     */
    v1OrganizationsLogoUpdate: (
      { id }: V1OrganizationsLogoUpdateParams,
      data: V1OrganizationsLogoUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}/logo`,
        method: "PUT",
        body: data,
        secure: true,
        type: "multipart/form-data",
        format: "json",
        ...params,
      }),

    /**
     * @description Changes a member's organization role. Only the organization owner can change member roles; owners cannot change their own role, and demoting the organization's only owner is rejected as a conflict, so an organization always keeps at least one owner. Requests outside the caller's memberships and memberships from another organization are reported as not found.
     *
     * @tags organizations
     * @name V1OrganizationsMembersPartialUpdate
     * @summary Update the role of an organization member
     * @request PATCH:/api/v1/organizations/{id}/members/{memberId}
     * @secure
     */
    v1OrganizationsMembersPartialUpdate: (
      { id, memberId }: V1OrganizationsMembersPartialUpdateParams,
      data: V1OrganizationsMembersPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}/members/${memberId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes an organization membership. Only the organization owner can remove members; owners cannot remove their own membership, and removing the organization's only owner is rejected as a conflict, so an organization always keeps at least one owner. Requests outside the caller's memberships and memberships from another organization are reported as not found.
     *
     * @tags organizations
     * @name V1OrganizationsMembersDelete
     * @summary Remove a member from an organization
     * @request DELETE:/api/v1/organizations/{id}/members/{memberId}
     * @secure
     */
    v1OrganizationsMembersDelete: (
      { id, memberId }: V1OrganizationsMembersDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${id}/members/${memberId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Uses the session user as the owner of the new organization (membership included) and the admin of a default workspace inside it (membership and audit row included).
     *
     * @tags organizations
     * @name V1OrganizationsAccountCreate
     * @summary Create an organization and default workspace for the signed in user
     * @request POST:/api/v1/organizations/account
     * @secure
     */
    v1OrganizationsAccountCreate: (
      data: V1OrganizationsAccountCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          };
          workspace: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            description: string | null;
            /** @maxLength 3 */
            currency: string;
            /** @maxLength 64 */
            timezone: string;
            /** @maxLength 5 */
            businessDayBoundary: string;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/account`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the session user's profile. The user id is taken from the session, never from the request.
     *
     * @tags users
     * @name V1UsersInfoList
     * @summary Get the signed in user's info
     * @request GET:/api/v1/users/info
     * @secure
     */
    v1UsersInfoList: (params: RequestParams = {}) =>
      this.request<
        {
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/users/info`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the session user's name, first/last name, username, and/or image. The user id is taken from the session, never from the request. Email is not mutable here; it changes only through the verified change-email flow.
     *
     * @tags users
     * @name V1UsersInfoPartialUpdate
     * @summary Update the signed in user's info
     * @request PATCH:/api/v1/users/info
     * @secure
     */
    v1UsersInfoPartialUpdate: (
      data: V1UsersInfoPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/users/info`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Accepts a multipart form with an image file (png, jpeg, or webp, up to 2 MB), stores it under static/users/images, updates the user's image, and deletes the replaced image file. The user id is taken from the session, never from the request.
     *
     * @tags users
     * @name V1UsersImageUpdate
     * @summary Update the signed in user's profile image
     * @request PUT:/api/v1/users/image
     * @secure
     */
    v1UsersImageUpdate: (
      data: V1UsersImageUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/users/image`,
        method: "PUT",
        body: data,
        secure: true,
        type: "multipart/form-data",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspaces the session user can reach — those they hold a workspace membership for, plus every workspace of an organization they own — newest first, each joined with its organization and the user's organization membership row. The user id is taken from the session, never from the request.
     *
     * @tags workspaces
     * @name V1WorkspacesList
     * @summary List the signed in user's workspaces
     * @request GET:/api/v1/workspaces
     * @secure
     */
    v1WorkspacesList: (params: RequestParams = {}) =>
      this.request<
        {
          workspaces: {
            workspace: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              organizationId: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              description: string | null;
              /** @maxLength 3 */
              currency: string;
              /** @maxLength 64 */
              timezone: string;
              /** @maxLength 5 */
              businessDayBoundary: string;
              createdBy: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              /**
               * @min 0
               * @max 4
               */
              minorUnits: number;
            };
            organization: {
              /** @format uuid */
              id: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              logo: string | null;
              description: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            member: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              organizationId: string;
              userId: string;
              role: "owner" | "admin" | "member";
              /** @format date-time */
              joinedAt: string;
              addedBy: string | null;
            };
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a workspace inside the given organization with a server-generated slug and adds the creator as its workspace admin with a workspace.membership row and a workspace.created audit row. Requests outside the caller's organization memberships are reported as not found; callers whose organization role does not grant workspace:create are rejected as forbidden.
     *
     * @tags workspaces
     * @name V1WorkspacesCreate
     * @summary Create a workspace in an organization the signed in user is a member of
     * @request POST:/api/v1/workspaces
     * @secure
     */
    v1WorkspacesCreate: (
      data: V1WorkspacesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          workspace: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            description: string | null;
            /** @maxLength 3 */
            currency: string;
            /** @maxLength 64 */
            timezone: string;
            /** @maxLength 5 */
            businessDayBoundary: string;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace, its organization, the caller's organization membership row, and the caller's workspace membership row (null when they are not a workspace member). Requests outside the caller's organization memberships are reported as not found.
     *
     * @tags workspaces
     * @name V1WorkspacesDetail
     * @summary Get a workspace the signed in user can reach
     * @request GET:/api/v1/workspaces/{id}
     * @secure
     */
    v1WorkspacesDetail: (
      { id }: V1WorkspacesDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          workspace: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            description: string | null;
            /** @maxLength 3 */
            currency: string;
            /** @maxLength 64 */
            timezone: string;
            /** @maxLength 5 */
            businessDayBoundary: string;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
          } | null;
          organization: {
            /** @format uuid */
            id: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            logo: string | null;
            description: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          membership: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          } | null;
          workspaceMembership: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the name, description, and/or money-time settings (currency, timezone, business-day boundary). A changed name regenerates the workspace slug; requests where no field actually differs return the current row. Orders, payments, end-of-day close, and reporting read the settings instead of hardcoding currency/timezone behavior. Requests outside the caller's memberships are reported as not found; callers whose roles do not grant workspace:update are rejected as forbidden.
     *
     * @tags workspaces
     * @name V1WorkspacesPartialUpdate
     * @summary Update a workspace the signed in user can reach
     * @request PATCH:/api/v1/workspaces/{id}
     * @secure
     */
    v1WorkspacesPartialUpdate: (
      { id }: V1WorkspacesPartialUpdateParams,
      data: V1WorkspacesPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          workspace: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 150 */
            slug: string;
            description: string | null;
            /** @maxLength 3 */
            currency: string;
            /** @maxLength 64 */
            timezone: string;
            /** @maxLength 5 */
            businessDayBoundary: string;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's memberships, oldest join first, each joined with the workspace, its organization, the member's user row (through the underlying organization membership), and the user who added them (null when unknown). Requests outside the caller's organizations are reported as not found.
     *
     * @tags workspaces
     * @name V1WorkspacesMembersList
     * @summary List the members of a workspace
     * @request GET:/api/v1/workspaces/{id}/members
     * @secure
     */
    v1WorkspacesMembersList: (
      { id }: V1WorkspacesMembersListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          members: {
            member: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              workspaceId: string;
              /** @format uuid */
              organizationMemberId: string;
              /** @format uuid */
              organizationId: string;
              role: "admin" | "member";
              /** @format date-time */
              joinedAt: string;
              addedBy: string | null;
            };
            workspace: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              organizationId: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              description: string | null;
              /** @maxLength 3 */
              currency: string;
              /** @maxLength 64 */
              timezone: string;
              /** @maxLength 5 */
              businessDayBoundary: string;
              createdBy: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            organization: {
              /** @format uuid */
              id: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              logo: string | null;
              description: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            user: {
              id: string;
              name: string;
              email: string;
              emailVerified: boolean;
              image: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              username: string | null;
              displayUsername: string | null;
              firstName: string;
              lastName: string;
            };
            addedByUser: {
              id: string;
              name: string;
              email: string;
              emailVerified: boolean;
              image: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              username: string | null;
              displayUsername: string | null;
              firstName: string;
              lastName: string;
            } | null;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}/members`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Adds an organization member of the workspace's organization to the workspace with the given role (default member). Requires workspace:member:add — granted to workspace admins, with organization owners holding the workspace admin role implicitly. Requests outside the caller's organizations, or for a user who is not a member of the workspace's organization, are reported as not found; adding an existing workspace member is reported as a conflict.
     *
     * @tags workspaces
     * @name V1WorkspacesMembersCreate
     * @summary Add a member to a workspace
     * @request POST:/api/v1/workspaces/{id}/members
     * @secure
     */
    v1WorkspacesMembersCreate: (
      { id }: V1WorkspacesMembersCreateParams,
      data: V1WorkspacesMembersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}/members`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the caller's own workspace membership. Authorized by holding the membership itself, not by a permission grant; the sole explicit workspace admin cannot leave (so a workspace is never left without one), while organization owners may leave their explicit membership row and keep the implicit workspace admin through their organization role. Requests outside the caller's organizations are reported as not found; callers without a workspace membership row are rejected as forbidden.
     *
     * @tags workspaces
     * @name V1WorkspacesMembersMeDelete
     * @summary Leave a workspace
     * @request DELETE:/api/v1/workspaces/{id}/members/me
     * @secure
     */
    v1WorkspacesMembersMeDelete: (
      { id }: V1WorkspacesMembersMeDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}/members/me`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Changes a member's workspace role. Requires workspace:member:update — granted to workspace admins, with organization owners holding the workspace admin role implicitly; callers cannot change their own role. Requests outside the caller's organizations and memberships from another workspace are reported as not found.
     *
     * @tags workspaces
     * @name V1WorkspacesMembersPartialUpdate
     * @summary Update the role of a workspace member
     * @request PATCH:/api/v1/workspaces/{id}/members/{memberId}
     * @secure
     */
    v1WorkspacesMembersPartialUpdate: (
      { id, memberId }: V1WorkspacesMembersPartialUpdateParams,
      data: V1WorkspacesMembersPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}/members/${memberId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes a workspace membership. Requires workspace:member:remove — granted to workspace admins, with organization owners holding the workspace admin role implicitly; callers cannot remove their own membership. Requests outside the caller's organizations and memberships from another workspace are reported as not found.
     *
     * @tags workspaces
     * @name V1WorkspacesMembersDelete
     * @summary Remove a member from a workspace
     * @request DELETE:/api/v1/workspaces/{id}/members/{memberId}
     * @secure
     */
    v1WorkspacesMembersDelete: (
      { id, memberId }: V1WorkspacesMembersDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspaces/${id}/members/${memberId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the invitations addressed to the session user's email, across all organizations, newest first, each joined with the inviting organization and the inviter's user row. Optionally narrowed by status. The user id is taken from the session, never from the request.
     *
     * @tags invitations
     * @name V1InvitationsList
     * @summary List invitations addressed to the signed in user
     * @request GET:/api/v1/invitations
     * @secure
     */
    v1InvitationsList: (
      query: V1InvitationsListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitations: {
            invitation: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              organizationId: string;
              invitedBy: string;
              /** @maxLength 255 */
              invitedUserEmail: string;
              status:
                | "pending"
                | "accepted"
                | "declined"
                | "expired"
                | "revoked";
              /** @format date-time */
              expiresAt: string;
              /** @format date-time */
              acceptedAt: string | null;
              /** @format date-time */
              createdAt: string;
            };
            organization: {
              /** @format uuid */
              id: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              logo: string | null;
              description: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            invitedByUser: {
              id: string;
              name: string;
              email: string;
              emailVerified: boolean;
              image: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              username: string | null;
              displayUsername: string | null;
              firstName: string;
              lastName: string;
            };
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/invitations`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Accepts a pending invitation addressed to the session user's email (matched case-insensitively): creates the organization membership (plain member) and flips the invitation to accepted in one transaction. The invitee is usually not a member of the organization yet, so no x-organization-id header is required — the email match is what authorizes the caller, and anyone else is rejected as forbidden. An invitation that is not pending — including one that lazily expired — or an invitee who is already a member is rejected as a conflict. An invitation of another organization is indistinguishable from a missing one and reported as not found. Both ids come from the invitee's inbox (GET /invitations).
     *
     * @tags invitations
     * @name V1OrganizationsInvitationsAcceptCreate
     * @summary Accept an invitation addressed to the signed in user
     * @request POST:/api/v1/organizations/{organizationId}/invitations/{invitationId}/accept
     * @secure
     */
    v1OrganizationsInvitationsAcceptCreate: (
      {
        organizationId,
        invitationId,
      }: V1OrganizationsInvitationsAcceptCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            invitedBy: string;
            /** @maxLength 255 */
            invitedUserEmail: string;
            status: "pending" | "accepted" | "declined" | "expired" | "revoked";
            /** @format date-time */
            expiresAt: string;
            /** @format date-time */
            acceptedAt: string | null;
            /** @format date-time */
            createdAt: string;
          };
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${organizationId}/invitations/${invitationId}/accept`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Declines a pending invitation addressed to the session user's email (matched case-insensitively): flips the invitation to the terminal declined status in one transaction; no membership is created. The invitee is usually not a member of the organization yet, so no x-organization-id header is required — the email match is what authorizes the caller, and anyone else is rejected as forbidden. An invitation that is not pending — including one that lazily expired — is rejected as a conflict. An invitation of another organization is indistinguishable from a missing one and reported as not found. Declining frees the invitee's email for a new pending invitation. Both ids come from the invitee's inbox (GET /invitations).
     *
     * @tags invitations
     * @name V1OrganizationsInvitationsDeclineCreate
     * @summary Decline an invitation addressed to the signed in user
     * @request POST:/api/v1/organizations/{organizationId}/invitations/{invitationId}/decline
     * @secure
     */
    v1OrganizationsInvitationsDeclineCreate: (
      {
        organizationId,
        invitationId,
      }: V1OrganizationsInvitationsDeclineCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            invitedBy: string;
            /** @maxLength 255 */
            invitedUserEmail: string;
            status: "pending" | "accepted" | "declined" | "expired" | "revoked";
            /** @format date-time */
            expiresAt: string;
            /** @format date-time */
            acceptedAt: string | null;
            /** @format date-time */
            createdAt: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organizations/${organizationId}/invitations/${invitationId}/decline`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the invitations of the organization named by the x-organization-id header, newest first, each joined with the organization and the inviter's user row. Optionally narrowed by status. Requires membership of that organization and organization:invitation:read; anything else is rejected as forbidden.
     *
     * @tags invitations
     * @name V1OrganizationInvitationsList
     * @summary List the active organization's invitations
     * @request GET:/api/v1/organization/invitations
     * @secure
     */
    v1OrganizationInvitationsList: (
      query: V1OrganizationInvitationsListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitations: {
            invitation: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              organizationId: string;
              invitedBy: string;
              /** @maxLength 255 */
              invitedUserEmail: string;
              status:
                | "pending"
                | "accepted"
                | "declined"
                | "expired"
                | "revoked";
              /** @format date-time */
              expiresAt: string;
              /** @format date-time */
              acceptedAt: string | null;
              /** @format date-time */
              createdAt: string;
            };
            organization: {
              /** @format uuid */
              id: string;
              /** @maxLength 100 */
              name: string;
              /** @maxLength 150 */
              slug: string;
              logo: string | null;
              description: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            invitedByUser: {
              id: string;
              name: string;
              email: string;
              emailVerified: boolean;
              image: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              username: string | null;
              displayUsername: string | null;
              firstName: string;
              lastName: string;
            };
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organization/invitations`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a pending invitation for an email address. The email is normalized to lowercase and the expiry is server-managed (7 days). The inviter is taken from the session. Requires membership of the organization named by the x-organization-id header and organization:member:invite; anything else is rejected as forbidden.
     *
     * @tags invitations
     * @name V1OrganizationInvitationsCreate
     * @summary Invite someone to the active organization
     * @request POST:/api/v1/organization/invitations
     * @secure
     */
    v1OrganizationInvitationsCreate: (
      data: V1OrganizationInvitationsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            invitedBy: string;
            /** @maxLength 255 */
            invitedUserEmail: string;
            status: "pending" | "accepted" | "declined" | "expired" | "revoked";
            /** @format date-time */
            expiresAt: string;
            /** @format date-time */
            acceptedAt: string | null;
            /** @format date-time */
            createdAt: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organization/invitations`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Flips a pending invitation to the terminal revoked status (rows are kept as history, never deleted). An invitation that is not pending — including one that lazily expired — is rejected as a conflict. The revoker is taken from the session. Requires membership of the organization named by the x-organization-id header and organization:invitation:revoke; anything else is rejected as forbidden. An invitation of another organization is indistinguishable from a missing one and reported as not found.
     *
     * @tags invitations
     * @name V1OrganizationInvitationsRevokeCreate
     * @summary Revoke a pending invitation of the active organization
     * @request POST:/api/v1/organization/invitations/{invitationId}/revoke
     * @secure
     */
    v1OrganizationInvitationsRevokeCreate: (
      { invitationId }: V1OrganizationInvitationsRevokeCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          invitation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            invitedBy: string;
            /** @maxLength 255 */
            invitedUserEmail: string;
            status: "pending" | "accepted" | "declined" | "expired" | "revoked";
            /** @format date-time */
            expiresAt: string;
            /** @format date-time */
            acceptedAt: string | null;
            /** @format date-time */
            createdAt: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organization/invitations/${invitationId}/revoke`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a user account on behalf of the organization named by the x-organization-id header: inserts the user and their email/password credential, then the organization membership (plain member) — and, when a workspaceId belonging to that organization is supplied, a workspace membership (plain member) — all in one transaction. An initial password must be provided; the created user signs in with it and can change it later. When a workspaceId is given, the workspace must belong to the organization, else it is reported as not found. An email or username that already belongs to a user is rejected as a conflict. Requires membership of the organization and organization:user:create; anything else is rejected as forbidden.
     *
     * @tags users
     * @name V1OrganizationUsersCreate
     * @summary Create a user account and join it to the active organization
     * @request POST:/api/v1/organization/users
     * @secure
     */
    v1OrganizationUsersCreate: (
      data: V1OrganizationUsersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          user: {
            id: string;
            name: string;
            email: string;
            emailVerified: boolean;
            image: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            username: string | null;
            displayUsername: string | null;
            firstName: string;
            lastName: string;
          };
          member: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            organizationId: string;
            userId: string;
            role: "owner" | "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          };
          workspaceMember: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            organizationMemberId: string;
            /** @format uuid */
            organizationId: string;
            role: "admin" | "member";
            /** @format date-time */
            joinedAt: string;
            addedBy: string | null;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/organization/users`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Rewrites category positions from a full ordered id list — the client sends every category id of the workspace exactly once, in display order, and positions become 0..n-1. A list that does not match the workspace's current categories (stale view, foreign id, duplicate) is rejected as a conflict, so a reorder never silently drops or resurrects rows. Requires catalog:category:update; one catalog_category.updated audit row is written per moved category on the same transaction.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogCategoriesReorderPartialUpdate
     * @summary Reorder the active workspace's menu categories
     * @request PATCH:/api/v1/workspace/catalog/categories/reorder
     * @secure
     */
    v1WorkspaceCatalogCategoriesReorderPartialUpdate: (
      data: V1WorkspaceCatalogCategoriesReorderPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          categories: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/categories/reorder`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every category of the workspace named by the x-workspace-id header in position order (oldest created breaks ties), archived ones included — this is the back-office read, availability filtering happens in the composite menu read. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogCategoriesList
     * @summary List the active workspace's menu categories
     * @request GET:/api/v1/workspace/catalog/categories
     * @secure
     */
    v1WorkspaceCatalogCategoriesList: (params: RequestParams = {}) =>
      this.request<
        {
          categories: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/categories`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a category in the workspace named by the x-workspace-id header, appended to the end of the current order (max position + 1). The actor is taken from the session and a catalog_category.created audit row is written on the same transaction. Requires catalog:category:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogCategoriesCreate
     * @summary Create a menu category in the active workspace
     * @request POST:/api/v1/workspace/catalog/categories
     * @secure
     */
    v1WorkspaceCatalogCategoriesCreate: (
      data: V1WorkspaceCatalogCategoriesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          category: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/categories`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a category's name, description, and/or active flag. A no-change request returns the current row without writing an audit row. Requires catalog:category:update; a catalog_category.updated audit row with the field-level diff is written on the same transaction. A category of another workspace is indistinguishable from a missing one and reported as not found; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogCategoriesPartialUpdate
     * @summary Update a menu category of the active workspace
     * @request PATCH:/api/v1/workspace/catalog/categories/{categoryId}
     * @secure
     */
    v1WorkspaceCatalogCategoriesPartialUpdate: (
      { categoryId }: V1WorkspaceCatalogCategoriesPartialUpdateParams,
      data: V1WorkspaceCatalogCategoriesPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          category: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/categories/${categoryId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the category (is_active = false) instead of deleting it, so rows stay referenceable by menu items and future orders; archiving an already archived category returns the current row without writing an audit row. Requires catalog:category:delete; a catalog_category.archived audit row is written on the same transaction. A category of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogCategoriesDelete
     * @summary Archive a menu category of the active workspace
     * @request DELETE:/api/v1/workspace/catalog/categories/{categoryId}
     * @secure
     */
    v1WorkspaceCatalogCategoriesDelete: (
      { categoryId }: V1WorkspaceCatalogCategoriesDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          category: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/categories/${categoryId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every tax class of the workspace named by the x-workspace-id header, oldest created first. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogTaxClassesList
     * @summary List the active workspace's tax classes
     * @request GET:/api/v1/workspace/catalog/tax-classes
     * @secure
     */
    v1WorkspaceCatalogTaxClassesList: (params: RequestParams = {}) =>
      this.request<
        {
          taxClasses: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            rate: number;
            isDefault: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/tax-classes`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a named tax rate (rate in basis points, e.g. 825 = 8.25%) in the workspace named by the x-workspace-id header. The first class of a workspace is always the default; passing isDefault: true promotes the new class and demotes the previous default on the same transaction. The actor is taken from the session and a tax_class.created audit row is written on the same transaction. Requires catalog:tax:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogTaxClassesCreate
     * @summary Create a tax class in the active workspace
     * @request POST:/api/v1/workspace/catalog/tax-classes
     * @secure
     */
    v1WorkspaceCatalogTaxClassesCreate: (
      data: V1WorkspaceCatalogTaxClassesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          taxClass: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            rate: number;
            isDefault: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/tax-classes`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a tax class's name, rate, and/or default flag. Setting isDefault: true promotes the class and demotes the previous default; setting isDefault: false on the current default is rejected as a conflict — promote another class instead, so the workspace never loses its default while classes remain. A no-change request returns the current row without writing an audit row. Requires catalog:tax:update; a tax_class.updated audit row with the field-level diff is written on the same transaction. A tax class of another workspace is indistinguishable from a missing one and reported as not found; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogTaxClassesPartialUpdate
     * @summary Update a tax class of the active workspace
     * @request PATCH:/api/v1/workspace/catalog/tax-classes/{taxClassId}
     * @secure
     */
    v1WorkspaceCatalogTaxClassesPartialUpdate: (
      { taxClassId }: V1WorkspaceCatalogTaxClassesPartialUpdateParams,
      data: V1WorkspaceCatalogTaxClassesPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          taxClass: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            rate: number;
            isDefault: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/tax-classes/${taxClassId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes the tax class (tax classes carry no archive flag — items reference a rate, not a historical row). When the deleted class was the workspace's default, the oldest remaining class is promoted on the same transaction with its own tax_class.updated audit row; with no remaining class, the workspace is left without a default until one is created. Requires catalog:tax:delete; a tax_class.deleted audit row is written on the same transaction. A tax class of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogTaxClassesDelete
     * @summary Delete a tax class of the active workspace
     * @request DELETE:/api/v1/workspace/catalog/tax-classes/{taxClassId}
     * @secure
     */
    v1WorkspaceCatalogTaxClassesDelete: (
      { taxClassId }: V1WorkspaceCatalogTaxClassesDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          taxClass: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            rate: number;
            isDefault: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/tax-classes/${taxClassId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every station of the workspace named by the x-workspace-id header in position order (oldest created breaks ties). Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogStationsList
     * @summary List the active workspace's kitchen stations
     * @request GET:/api/v1/workspace/catalog/stations
     * @secure
     */
    v1WorkspaceCatalogStationsList: (params: RequestParams = {}) =>
      this.request<
        {
          stations: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/stations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a station in the workspace named by the x-workspace-id header, appended to the end of the current order (max position + 1). The actor is taken from the session; a kitchen_station.created audit row and a catalog.station.created event are written on the same transaction. Requires catalog:station:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogStationsCreate
     * @summary Create a kitchen station in the active workspace
     * @request POST:/api/v1/workspace/catalog/stations
     * @secure
     */
    v1WorkspaceCatalogStationsCreate: (
      data: V1WorkspaceCatalogStationsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          station: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/stations`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a station's name. A no-change request returns the current row without writing an audit row. Requires catalog:station:update; a kitchen_station.updated audit row with the field-level diff and a catalog.station.updated event are written on the same transaction. A station of another workspace is indistinguishable from a missing one and reported as not found; a name already used in the workspace is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogStationsPartialUpdate
     * @summary Update a kitchen station of the active workspace
     * @request PATCH:/api/v1/workspace/catalog/stations/{stationId}
     * @secure
     */
    v1WorkspaceCatalogStationsPartialUpdate: (
      { stationId }: V1WorkspaceCatalogStationsPartialUpdateParams,
      data: V1WorkspaceCatalogStationsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          station: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/stations/${stationId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes the station; menu items routed to it lose their routing through the set-null foreign key. Requires catalog:station:delete; a kitchen_station.deleted audit row and a catalog.station.deleted event are written on the same transaction. A station of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogStationsDelete
     * @summary Delete a kitchen station of the active workspace
     * @request DELETE:/api/v1/workspace/catalog/stations/{stationId}
     * @secure
     */
    v1WorkspaceCatalogStationsDelete: (
      { stationId }: V1WorkspaceCatalogStationsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          station: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/stations/${stationId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns a page of the workspace's items, position first (oldest created breaks ties), optionally narrowed to a category (categoryId), the active flag (active), and a case-insensitive name search (q); limit/offset paginate (limit capped at 100, default 50) and total is the unpaginated match count. Archived items are included unless filtered — this is the back-office read, availability filtering happens in the composite menu read. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsList
     * @summary List the active workspace's menu items
     * @request GET:/api/v1/workspace/catalog/items
     * @secure
     */
    v1WorkspaceCatalogItemsList: (
      query: V1WorkspaceCatalogItemsListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          items: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
          /** @min 0 */
          total: number;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates an item in the workspace named by the x-workspace-id header, appended to the end of its category's order (max position + 1). basePrice is integer minor units (e.g. 1250 = $12.50). A category, tax class, or station id that does not belong to the workspace is reported as not found; a null taxClassId means the workspace's default tax class applies. The actor is taken from the session; a menu_item.created audit row and a catalog.item.created event are written on the same transaction. Requires catalog:item:create.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsCreate
     * @summary Create a menu item in the active workspace
     * @request POST:/api/v1/workspace/catalog/items
     * @secure
     */
    v1WorkspaceCatalogItemsCreate: (
      data: V1WorkspaceCatalogItemsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the item scoped to the workspace named by the x-workspace-id header. An item of another workspace is indistinguishable from a missing one and reported as not found. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsDetail
     * @summary Get a menu item of the active workspace
     * @request GET:/api/v1/workspace/catalog/items/{itemId}
     * @secure
     */
    v1WorkspaceCatalogItemsDetail: (
      { itemId }: V1WorkspaceCatalogItemsDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates an item's name, description, base price (integer minor units), category, tax class, station, and/or active flag. A no-change request returns the current row without writing an audit row. A referenced category/tax class/station id that does not belong to the workspace is reported as not found; a null id clears the reference. Requires catalog:item:update; a menu_item.updated audit row with the field-level diff and a catalog.item.updated event are written on the same transaction. An item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsPartialUpdate
     * @summary Update a menu item of the active workspace
     * @request PATCH:/api/v1/workspace/catalog/items/{itemId}
     * @secure
     */
    v1WorkspaceCatalogItemsPartialUpdate: (
      { itemId }: V1WorkspaceCatalogItemsPartialUpdateParams,
      data: V1WorkspaceCatalogItemsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the item (is_active = false) instead of deleting it, so rows stay referenceable by future orders; archiving an already archived item returns the current row without writing an audit row. Requires catalog:item:delete; a menu_item.archived audit row and a catalog.item.archived event are written on the same transaction. An item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsDelete
     * @summary Archive a menu item of the active workspace
     * @request DELETE:/api/v1/workspace/catalog/items/{itemId}
     * @secure
     */
    v1WorkspaceCatalogItemsDelete: (
      { itemId }: V1WorkspaceCatalogItemsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Accepts a multipart form with an image file (png, jpeg, or webp, up to 2 MB), stores it under static/workspaces/{workspaceId}/items, updates the item's image, and deletes the replaced file. The workspace is addressed by the x-workspace-id header and the stored path is relative to static/. Requires catalog:item:update; a menu_item.updated audit row (diff over image) and a catalog.item.updated event are written on the same transaction. An item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsImageUpdate
     * @summary Update a menu item's image in the active workspace
     * @request PUT:/api/v1/workspace/catalog/items/{itemId}/image
     * @secure
     */
    v1WorkspaceCatalogItemsImageUpdate: (
      { itemId }: V1WorkspaceCatalogItemsImageUpdateParams,
      data: V1WorkspaceCatalogItemsImageUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          previousImage: string | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/image`,
        method: "PUT",
        body: data,
        secure: true,
        type: "multipart/form-data",
        format: "json",
        ...params,
      }),

    /**
     * @description Marks the item sold out, optionally with an auto-expiry moment (until, ISO 8601) — after until passes the item is orderable again without any write; without until it stays sold out until manually restocked. Re-marking with the same expiry returns the current row without writing an audit row. Requires catalog:item:update (the 86 permission); a menu_item.sold_out audit row and a catalog.item.sold_out event — the propagation hook ordering channels subscribe to — are written on the same transaction. An item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsSoldOutCreate
     * @summary Mark a menu item sold out (the 86 switch)
     * @request POST:/api/v1/workspace/catalog/items/{itemId}/sold-out
     * @secure
     */
    v1WorkspaceCatalogItemsSoldOutCreate: (
      { itemId }: V1WorkspaceCatalogItemsSoldOutCreateParams,
      data: V1WorkspaceCatalogItemsSoldOutCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/sold-out`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Restocks the item, clearing the sold-out flag and its expiry. Restocking an item that is not sold out returns the current row without writing an audit row. Requires catalog:item:update; a menu_item.restocked audit row and a catalog.item.restocked event are written on the same transaction. An item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsSoldOutDelete
     * @summary Restock a menu item (clear the 86 switch)
     * @request DELETE:/api/v1/workspace/catalog/items/{itemId}/sold-out
     * @secure
     */
    v1WorkspaceCatalogItemsSoldOutDelete: (
      { itemId }: V1WorkspaceCatalogItemsSoldOutDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          item: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            categoryId: string | null;
            /** @maxLength 100 */
            name: string;
            description: string | null;
            image: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            basePrice: number;
            /** @format uuid */
            taxClassId: string | null;
            /** @format uuid */
            stationId: string | null;
            isActive: boolean;
            isSoldOut: boolean;
            /** @format date-time */
            soldOutUntil: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/sold-out`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every variant of the item, position first (oldest created breaks ties). Requires membership of the workspace's organization and catalog:read; an item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsVariantsList
     * @summary List the variants of a menu item
     * @request GET:/api/v1/workspace/catalog/items/{itemId}/variants
     * @secure
     */
    v1WorkspaceCatalogItemsVariantsList: (
      { itemId }: V1WorkspaceCatalogItemsVariantsListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          variants: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            isDefault: boolean;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/variants`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a named variant ({ name, priceDelta, isDefault? }) with a signed price delta in integer minor units — negative deltas are legal; the resolved price is clamped at resolution time. The item's first variant is always the default; isDefault: true promotes the new variant and demotes the previous default on the same transaction. The actor is taken from the session; an item_variant.created audit row and a catalog.item_variant.created event are written on the same transaction. Requires catalog:item:create; a name already used by another variant of the item is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsVariantsCreate
     * @summary Create a variant on a menu item
     * @request POST:/api/v1/workspace/catalog/items/{itemId}/variants
     * @secure
     */
    v1WorkspaceCatalogItemsVariantsCreate: (
      { itemId }: V1WorkspaceCatalogItemsVariantsCreateParams,
      data: V1WorkspaceCatalogItemsVariantsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          variant: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            isDefault: boolean;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/variants`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the variant's name, price delta, and/or default flag. Setting isDefault: true promotes the variant and demotes the previous default on the same transaction; setting isDefault: false on the current default is rejected as a conflict (promote another variant instead, so the item never loses its default while variants remain). A no-change request returns the current row without writing an audit row. Requires catalog:item:update; an item_variant.updated audit row with the field-level diff and a catalog.item_variant.updated event are written on the same transaction. A variant of another item is indistinguishable from a missing one and reported as not found; a name already used by another variant of the item is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsVariantsPartialUpdate
     * @summary Update a variant of a menu item
     * @request PATCH:/api/v1/workspace/catalog/items/{itemId}/variants/{variantId}
     * @secure
     */
    v1WorkspaceCatalogItemsVariantsPartialUpdate: (
      { itemId, variantId }: V1WorkspaceCatalogItemsVariantsPartialUpdateParams,
      data: V1WorkspaceCatalogItemsVariantsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          variant: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            isDefault: boolean;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/variants/${variantId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes the variant (variants carry no archive flag). When the deleted variant was the item's default, the oldest remaining variant is promoted on the same transaction with its own audit row and event; with no remaining variant the item is left without a default until one is created. Requires catalog:item:delete; an item_variant.deleted audit row and a catalog.item_variant.deleted event are written on the same transaction. A variant of another item is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsVariantsDelete
     * @summary Delete a variant of a menu item
     * @request DELETE:/api/v1/workspace/catalog/items/{itemId}/variants/{variantId}
     * @secure
     */
    v1WorkspaceCatalogItemsVariantsDelete: (
      { itemId, variantId }: V1WorkspaceCatalogItemsVariantsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          variant: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            isDefault: boolean;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/variants/${variantId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every modifier group of the workspace named by the x-workspace-id header, oldest created first — archived ones included; the composite menu read filters by is_active. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsList
     * @summary List the active workspace's modifier groups
     * @request GET:/api/v1/workspace/catalog/modifier-groups
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsList: (params: RequestParams = {}) =>
      this.request<
        {
          modifierGroups: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            minSelects: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            maxSelects: number | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a reusable choice set ({ name, minSelects?, maxSelects? }) — minSelects > 0 makes the group required, maxSelects null means unlimited. The actor is taken from the session; a modifier_group.created audit row and a catalog.modifier_group.created event are written on the same transaction. Requires catalog:modifier:create; 409 when the name is already used in the workspace or minSelects exceeds maxSelects.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsCreate
     * @summary Create a modifier group in the active workspace
     * @request POST:/api/v1/workspace/catalog/modifier-groups
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsCreate: (
      data: V1WorkspaceCatalogModifierGroupsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifierGroup: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            minSelects: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            maxSelects: number | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the group's name, selection rules, and/or active flag. The merged rules must keep minSelects <= maxSelects, otherwise the request is rejected as a conflict. A no-change request returns the current row without writing an audit row. Requires catalog:modifier:update; a modifier_group.updated audit row with the field-level diff and a catalog.modifier_group.updated event are written on the same transaction. A group of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsPartialUpdate
     * @summary Update a modifier group of the active workspace
     * @request PATCH:/api/v1/workspace/catalog/modifier-groups/{groupId}
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsPartialUpdate: (
      { groupId }: V1WorkspaceCatalogModifierGroupsPartialUpdateParams,
      data: V1WorkspaceCatalogModifierGroupsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifierGroup: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            minSelects: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            maxSelects: number | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the group (is_active = false) instead of deleting it — attachments and nesting edges stay in place and the composite menu read skips inactive groups; archiving an already archived group returns the current row without writing an audit row. Requires catalog:modifier:delete; a modifier_group.archived audit row and a catalog.modifier_group.archived event are written on the same transaction. A group of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsDelete
     * @summary Archive a modifier group of the active workspace
     * @request DELETE:/api/v1/workspace/catalog/modifier-groups/{groupId}
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsDelete: (
      { groupId }: V1WorkspaceCatalogModifierGroupsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifierGroup: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            minSelects: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            maxSelects: number | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every modifier of the group, position first (oldest created breaks ties) — archived ones included; the composite menu read filters by is_active. Requires membership of the workspace's organization and catalog:read; a group of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsModifiersList
     * @summary List the modifiers of a modifier group
     * @request GET:/api/v1/workspace/catalog/modifier-groups/{groupId}/modifiers
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsModifiersList: (
      { groupId }: V1WorkspaceCatalogModifierGroupsModifiersListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifiers: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            modifierGroupId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/modifiers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a selectable option ({ name, priceDelta }) with a signed price delta in integer minor units — negative deltas are legal; the resolved price clamps at resolution time. Appended at max position + 1. The actor is taken from the session; a modifier.created audit row and a catalog.modifier.created event are written on the same transaction. Requires catalog:modifier:create; 404 when the group is not in this workspace; 409 when the name is already used in the group.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsModifiersCreate
     * @summary Create a modifier on a modifier group
     * @request POST:/api/v1/workspace/catalog/modifier-groups/{groupId}/modifiers
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsModifiersCreate: (
      { groupId }: V1WorkspaceCatalogModifierGroupsModifiersCreateParams,
      data: V1WorkspaceCatalogModifierGroupsModifiersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifier: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            modifierGroupId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/modifiers`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the modifier's name, price delta, and/or active flag. A no-change request returns the current row without writing an audit row. Requires catalog:modifier:update; a modifier.updated audit row with the field-level diff and a catalog.modifier.updated event are written on the same transaction. A modifier of another group is indistinguishable from a missing one and reported as not found; a name already used in the group is rejected as a conflict.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsModifiersPartialUpdate
     * @summary Update a modifier of a modifier group
     * @request PATCH:/api/v1/workspace/catalog/modifier-groups/{groupId}/modifiers/{modifierId}
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsModifiersPartialUpdate: (
      {
        groupId,
        modifierId,
      }: V1WorkspaceCatalogModifierGroupsModifiersPartialUpdateParams,
      data: V1WorkspaceCatalogModifierGroupsModifiersPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifier: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            modifierGroupId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/modifiers/${modifierId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the modifier (is_active = false) instead of deleting it, so rows stay referenceable by future orders; archiving an already archived modifier returns the current row without writing an audit row. Requires catalog:modifier:delete; a modifier.archived audit row and a catalog.modifier.archived event are written on the same transaction. A modifier of another group is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsModifiersDelete
     * @summary Archive a modifier of a modifier group
     * @request DELETE:/api/v1/workspace/catalog/modifier-groups/{groupId}/modifiers/{modifierId}
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsModifiersDelete: (
      {
        groupId,
        modifierId,
      }: V1WorkspaceCatalogModifierGroupsModifiersDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          modifier: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            modifierGroupId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            priceDelta: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/modifiers/${modifierId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the group's nested child groups with their nesting rows, position first (oldest created breaks ties) — the sub-choices revealed when the parent's modifiers are selected. Requires membership of the workspace's organization and catalog:read; a group of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsChildrenList
     * @summary List the nested children of a modifier group
     * @request GET:/api/v1/workspace/catalog/modifier-groups/{groupId}/children
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsChildrenList: (
      { groupId }: V1WorkspaceCatalogModifierGroupsChildrenListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          children: {
            nesting: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              parentGroupId: string;
              /** @format uuid */
              childGroupId: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              position: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            group: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              workspaceId: string;
              /** @maxLength 100 */
              name: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              minSelects: number;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              maxSelects: number | null;
              isActive: boolean;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/children`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Nests { childGroupId } under the parent group — selecting the child's modifiers reveals the sub-choice in the resolved tree. Guards on write, each rejected as a conflict: a group cannot nest itself, cycles are rejected, nesting chains stay at or below three groups, and the same pair can only be nested once. Requires catalog:modifier:create; a modifier_group.nested audit row (entity: the child group, summary naming both sides) and a catalog.modifier_group.nested event are written on the same transaction. Either group outside this workspace is reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsChildrenCreate
     * @summary Nest a modifier group under another
     * @request POST:/api/v1/workspace/catalog/modifier-groups/{groupId}/children
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsChildrenCreate: (
      { groupId }: V1WorkspaceCatalogModifierGroupsChildrenCreateParams,
      data: V1WorkspaceCatalogModifierGroupsChildrenCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          nesting: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            parentGroupId: string;
            /** @format uuid */
            childGroupId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/children`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the nesting edge between the two groups. Requires catalog:modifier:delete; a modifier_group.unnested audit row (entity: the child group, summary naming both sides) and a catalog.modifier_group.unnested event are written on the same transaction. A missing parent or edge is reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogModifierGroupsChildrenDelete
     * @summary Unnest a child group from its parent
     * @request DELETE:/api/v1/workspace/catalog/modifier-groups/{groupId}/children/{childGroupId}
     * @secure
     */
    v1WorkspaceCatalogModifierGroupsChildrenDelete: (
      {
        groupId,
        childGroupId,
      }: V1WorkspaceCatalogModifierGroupsChildrenDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          nesting: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            parentGroupId: string;
            /** @format uuid */
            childGroupId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/modifier-groups/${groupId}/children/${childGroupId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the item's attached modifier groups with their full rows, position first (oldest created breaks ties) — archived groups included; the composite menu read filters by is_active. Requires membership of the workspace's organization and catalog:read; an item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsModifierGroupsList
     * @summary List the modifier groups attached to a menu item
     * @request GET:/api/v1/workspace/catalog/items/{itemId}/modifier-groups
     * @secure
     */
    v1WorkspaceCatalogItemsModifierGroupsList: (
      { itemId }: V1WorkspaceCatalogItemsModifierGroupsListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          attachments: {
            attachment: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              menuItemId: string;
              /** @format uuid */
              modifierGroupId: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              position: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
            group: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              workspaceId: string;
              /** @maxLength 100 */
              name: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              minSelects: number;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              maxSelects: number | null;
              isActive: boolean;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            };
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/modifier-groups`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Attaches { modifierGroupId } to the item, appended at max position + 1. Item and group must share the workspace; a pair already attached is rejected as a conflict. Requires catalog:modifier:create; a modifier_group.attached audit row (entity: the group, summary naming the item) and a catalog.modifier_group.attached event are written on the same transaction. An item or group outside this workspace is reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsModifierGroupsCreate
     * @summary Attach a modifier group to a menu item
     * @request POST:/api/v1/workspace/catalog/items/{itemId}/modifier-groups
     * @secure
     */
    v1WorkspaceCatalogItemsModifierGroupsCreate: (
      { itemId }: V1WorkspaceCatalogItemsModifierGroupsCreateParams,
      data: V1WorkspaceCatalogItemsModifierGroupsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          attachment: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            modifierGroupId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/modifier-groups`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the attachment edge between the item and the group. Requires catalog:modifier:delete; a modifier_group.detached audit row (entity: the group, summary naming the item) and a catalog.modifier_group.detached event are written on the same transaction. A missing item or attachment is reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsModifierGroupsDelete
     * @summary Detach a modifier group from a menu item
     * @request DELETE:/api/v1/workspace/catalog/items/{itemId}/modifier-groups/{groupId}
     * @secure
     */
    v1WorkspaceCatalogItemsModifierGroupsDelete: (
      { itemId, groupId }: V1WorkspaceCatalogItemsModifierGroupsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          attachment: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            modifierGroupId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/modifier-groups/${groupId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every recurring orderable window of the item, oldest created first. Windows are interpreted in the workspace timezone at read time; an item with no windows is always available time-wise. Requires membership of the workspace's organization and catalog:read; an item of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsAvailabilityList
     * @summary List the availability windows of a menu item
     * @request GET:/api/v1/workspace/catalog/items/{itemId}/availability
     * @secure
     */
    v1WorkspaceCatalogItemsAvailabilityList: (
      { itemId }: V1WorkspaceCatalogItemsAvailabilityListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          windows: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            daysOfWeek: number[];
            startTime: string;
            endTime: string;
            effectiveFrom: string | null;
            effectiveUntil: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/availability`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a recurring orderable window ({ daysOfWeek: 0-6 with 0 = Sunday, startTime / endTime as HH:MM, effectiveFrom? / effectiveUntil? as YYYY-MM-DD, inclusive }). An endTime before startTime wraps midnight with daysOfWeek naming the start day; an equal pair is a zero-length window and rejected with 400. Windows are immutable — changing one is delete and recreate. The actor is taken from the session; an availability_window.created audit row and a catalog.availability_window.created event are written on the same transaction. Requires catalog:availability:create; 404 when the item is not in this workspace.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsAvailabilityCreate
     * @summary Create an availability window on a menu item
     * @request POST:/api/v1/workspace/catalog/items/{itemId}/availability
     * @secure
     */
    v1WorkspaceCatalogItemsAvailabilityCreate: (
      { itemId }: V1WorkspaceCatalogItemsAvailabilityCreateParams,
      data: V1WorkspaceCatalogItemsAvailabilityCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          window: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            daysOfWeek: number[];
            startTime: string;
            endTime: string;
            effectiveFrom: string | null;
            effectiveUntil: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/availability`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes the window (scheduling config, not order-referenced state); the item becomes available per its remaining windows, or always when none remain. Requires catalog:availability:delete; an availability_window.deleted audit row and a catalog.availability_window.deleted event are written on the same transaction. A window of another item is indistinguishable from a missing one and reported as not found.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogItemsAvailabilityDelete
     * @summary Delete an availability window of a menu item
     * @request DELETE:/api/v1/workspace/catalog/items/{itemId}/availability/{windowId}
     * @secure
     */
    v1WorkspaceCatalogItemsAvailabilityDelete: (
      { itemId, windowId }: V1WorkspaceCatalogItemsAvailabilityDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          window: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            daysOfWeek: number[];
            startTime: string;
            endTime: string;
            effectiveFrom: string | null;
            effectiveUntil: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/items/${itemId}/availability/${windowId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description One snapshot for POS clients to poll: the workspace's active categories in position order, each with its active, currently-orderable items (position order) carrying every variant and every modifier group reachable from the item — flat by parent (parentGroupId + depth) with the group's active modifiers, so clients rebuild the at-most-three-level nesting locally. Availability filtering is deliberate: archived categories/items never leak, an 86'd item (unexpired) is out, and an item outside all of its windows — interpreted in the workspace timezone — is out; categories left with no orderable items are dropped. Prices stay raw deltas; order validation resolves them server-side. The response also carries the workspace's currency and timezone. Requires membership of the workspace's organization and catalog:read.
     *
     * @tags catalog
     * @name V1WorkspaceCatalogMenuList
     * @summary The composite POS menu of the active workspace
     * @request GET:/api/v1/workspace/catalog/menu
     * @secure
     */
    v1WorkspaceCatalogMenuList: (params: RequestParams = {}) =>
      this.request<
        {
          menu: {
            currency: string;
            /**
             * @min 0
             * @max 4
             */
            minorUnits: number;
            timezone: string;
            generatedAt: string;
            categories: {
              /** @format uuid */
              id: string;
              /** @maxLength 100 */
              name: string;
              description: string | null;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              position: number;
              items: {
                /** @format uuid */
                id: string;
                /** @format uuid */
                workspaceId: string;
                /** @format uuid */
                categoryId: string | null;
                /** @maxLength 100 */
                name: string;
                description: string | null;
                image: string | null;
                /**
                 * @min -2147483648
                 * @max 2147483647
                 */
                basePrice: number;
                /** @format uuid */
                taxClassId: string | null;
                /** @format uuid */
                stationId: string | null;
                isActive: boolean;
                isSoldOut: boolean;
                /** @format date-time */
                soldOutUntil: string | null;
                /**
                 * @min -2147483648
                 * @max 2147483647
                 */
                position: number;
                /** @format date-time */
                createdAt: string;
                /** @format date-time */
                updatedAt: string;
                variants: {
                  /** @format uuid */
                  id: string;
                  /** @format uuid */
                  menuItemId: string;
                  /** @maxLength 100 */
                  name: string;
                  /**
                   * @min -2147483648
                   * @max 2147483647
                   */
                  priceDelta: number;
                  isDefault: boolean;
                  /**
                   * @min -2147483648
                   * @max 2147483647
                   */
                  position: number;
                  /** @format date-time */
                  createdAt: string;
                  /** @format date-time */
                  updatedAt: string;
                }[];
                modifierGroups: {
                  /** @format uuid */
                  id: string;
                  /** @format uuid */
                  workspaceId: string;
                  /** @maxLength 100 */
                  name: string;
                  /**
                   * @min -2147483648
                   * @max 2147483647
                   */
                  minSelects: number;
                  /**
                   * @min -2147483648
                   * @max 2147483647
                   */
                  maxSelects: number | null;
                  isActive: boolean;
                  /** @format date-time */
                  createdAt: string;
                  /** @format date-time */
                  updatedAt: string;
                  parentGroupId: string | null;
                  /** @min 0 */
                  depth: number;
                  modifiers: {
                    /** @format uuid */
                    id: string;
                    /** @format uuid */
                    modifierGroupId: string;
                    /** @maxLength 100 */
                    name: string;
                    /**
                     * @min -2147483648
                     * @max 2147483647
                     */
                    priceDelta: number;
                    /**
                     * @min -2147483648
                     * @max 2147483647
                     */
                    position: number;
                    isActive: boolean;
                    /** @format date-time */
                    createdAt: string;
                    /** @format date-time */
                    updatedAt: string;
                  }[];
                }[];
              }[];
            }[];
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/catalog/menu`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every ingredient of the workspace named by the x-workspace-id header in name order, archived ones included — this is the back-office read. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryIngredientsList
     * @summary List the active workspace's ingredients
     * @request GET:/api/v1/workspace/inventory/ingredients
     * @secure
     */
    v1WorkspaceInventoryIngredientsList: (params: RequestParams = {}) =>
      this.request<
        {
          ingredients: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            baseUnit: "gram" | "ml" | "each";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            costPerBaseUnit: number;
            /** @format uuid */
            supplierId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/ingredients`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates an ingredient in the workspace named by the x-workspace-id header. cost_per_base_unit is the last known cost in integer minor units (recipe versions snapshot it). The actor is taken from the session and an ingredient.created audit row plus an inventory.ingredient.created event are written on the same transaction. Requires inventory:ingredient:create; a name already used in the workspace and an unknown supplier are rejected.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryIngredientsCreate
     * @summary Create an ingredient in the active workspace
     * @request POST:/api/v1/workspace/inventory/ingredients
     * @secure
     */
    v1WorkspaceInventoryIngredientsCreate: (
      data: V1WorkspaceInventoryIngredientsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ingredient: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            baseUnit: "gram" | "ml" | "each";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            costPerBaseUnit: number;
            /** @format uuid */
            supplierId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/ingredients`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates an ingredient's name, base unit, cost, supplier, and/or active flag. A no-change request returns the current row without writing an audit row. Changing the base unit reinterprets the whole ledger, so it is rejected as a conflict while any stock movement exists. Requires inventory:ingredient:update; an ingredient.updated audit row with the field-level diff plus an inventory.ingredient.updated event are written on the same transaction. An ingredient of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryIngredientsPartialUpdate
     * @summary Update an ingredient of the active workspace
     * @request PATCH:/api/v1/workspace/inventory/ingredients/{ingredientId}
     * @secure
     */
    v1WorkspaceInventoryIngredientsPartialUpdate: (
      { ingredientId }: V1WorkspaceInventoryIngredientsPartialUpdateParams,
      data: V1WorkspaceInventoryIngredientsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ingredient: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            baseUnit: "gram" | "ml" | "each";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            costPerBaseUnit: number;
            /** @format uuid */
            supplierId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/ingredients/${ingredientId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the ingredient when nothing references it. When any stock movement, recipe line, purchase order line, or count line still points at it, the ingredient is archived instead (is_active = false) so the ledger and its references stay intact — the response row shows which happened through its is_active flag. Requires inventory:ingredient:delete; the matching audit row and event are written on the same transaction. Archiving an already archived ingredient returns the current row without writing an audit row.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryIngredientsDelete
     * @summary Delete an ingredient, or archive it when referenced
     * @request DELETE:/api/v1/workspace/inventory/ingredients/{ingredientId}
     * @secure
     */
    v1WorkspaceInventoryIngredientsDelete: (
      { ingredientId }: V1WorkspaceInventoryIngredientsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ingredient: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            baseUnit: "gram" | "ml" | "each";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            costPerBaseUnit: number;
            /** @format uuid */
            supplierId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/ingredients/${ingredientId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every explicit conversion of the workspace named by the x-workspace-id header (1 from_unit = factor to_unit), from-unit first. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryUnitConversionsList
     * @summary List the active workspace's unit conversions
     * @request GET:/api/v1/workspace/inventory/unit-conversions
     * @secure
     */
    v1WorkspaceInventoryUnitConversionsList: (params: RequestParams = {}) =>
      this.request<
        {
          conversions: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 50 */
            fromUnit: string;
            /** @maxLength 50 */
            toUnit: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            factor: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/unit-conversions`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Declares that 1 from_unit equals factor to_unit in the workspace named by the x-workspace-id header (e.g. 1 kg = 1000 gram). Conversions are exact-direction only — the inverse is never assumed, so declare both directions when both are needed. A unit converting to itself is rejected (identity is implicit) as is a pair already declared. Requires inventory:ingredient:update; a unit_conversion.created audit row is written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryUnitConversionsCreate
     * @summary Declare a unit conversion in the active workspace
     * @request POST:/api/v1/workspace/inventory/unit-conversions
     * @secure
     */
    v1WorkspaceInventoryUnitConversionsCreate: (
      data: V1WorkspaceInventoryUnitConversionsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          conversion: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 50 */
            fromUnit: string;
            /** @maxLength 50 */
            toUnit: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            factor: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/unit-conversions`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Bulk-adds the curated system families — weight units into gram, volume units into ml, and grouping counts into each — matching the ingredient base units the ledger normalizes to. Idempotent: pairs already declared in the workspace are skipped and never rewritten, so re-running never disturbs a customized factor. Every newly inserted row writes its own unit_conversion.created audit row (no events — config). Requires inventory:ingredient:update.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryUnitConversionsSystemCreate
     * @summary Add the system unit conversions to the active workspace
     * @request POST:/api/v1/workspace/inventory/unit-conversions/system
     * @secure
     */
    v1WorkspaceInventoryUnitConversionsSystemCreate: (
      params: RequestParams = {},
    ) =>
      this.request<
        {
          system: {
            /** @min 0 */
            added: number;
            /** @min 0 */
            skipped: number;
            /** @min 0 */
            total: number;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/unit-conversions/system`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the conversion row. Movements already recorded stay normalized (the ledger converts at write time), but future quantities in the deleted unit pair are rejected until a replacement conversion is declared. Requires inventory:ingredient:update; a unit_conversion.deleted audit row is written on the same transaction. A conversion of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryUnitConversionsDelete
     * @summary Delete a unit conversion of the active workspace
     * @request DELETE:/api/v1/workspace/inventory/unit-conversions/{conversionId}
     * @secure
     */
    v1WorkspaceInventoryUnitConversionsDelete: (
      { conversionId }: V1WorkspaceInventoryUnitConversionsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          conversion: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 50 */
            fromUnit: string;
            /** @maxLength 50 */
            toUnit: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            factor: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/unit-conversions/${conversionId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description The on-hand projection: every ingredient of the workspace named by the x-workspace-id header with its ledger balance (sum of signed stock movements, in the ingredient's base unit — on-hand is never stored) and its par row when one exists. Archived ingredients are included; their stock is still real. With belowPar=true only ingredients whose balance is at or below their reorder threshold are returned (ingredients without a par row never match). Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryStockList
     * @summary Project on-hand stock per ingredient
     * @request GET:/api/v1/workspace/inventory/stock
     * @secure
     */
    v1WorkspaceInventoryStockList: (
      query: V1WorkspaceInventoryStockListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          stock: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            baseUnit: "gram" | "ml" | "each";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            costPerBaseUnit: number;
            /** @format uuid */
            supplierId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            onHand: number;
            parQuantity: number | null;
            reorderThreshold: number | null;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/stock`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Appends a waste movement to the ledger: the positive quantity depletes the ingredient's stock, converted into its base unit through the workspace's explicit conversions (an unknown unit pair is rejected as a conflict, never silently assumed). The reason is mandatory. Requires inventory:waste:record — waste is one of the sensitive ledger paths, granted to admins only until Phase 7 tunes roles. An inventory.movement.recorded event is written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryWasteCreate
     * @summary Record ingredient waste
     * @request POST:/api/v1/workspace/inventory/waste
     * @secure
     */
    v1WorkspaceInventoryWasteCreate: (
      data: V1WorkspaceInventoryWasteCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          movement: {
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            seq: number;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            ingredientId: string;
            type:
              | "receipt"
              | "depletion"
              | "waste"
              | "count_adjustment"
              | "manual_adjustment";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            quantity: number;
            /** @maxLength 50 */
            unit: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitCost: number | null;
            sourceType: "purchase_order" | "stock_count" | "order" | null;
            /** @format uuid */
            sourceId: string | null;
            actorUserId: string | null;
            /** @maxLength 255 */
            reason: string | null;
            /** @format date-time */
            createdAt: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/waste`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Appends a signed manual_adjustment movement to the ledger — the correction path for a mistaken entry (the ledger is append-only; corrections are counter-movements with a reason, never updates). The quantity is signed (positive adds stock, negative removes it) and is converted into the ingredient's base unit through the workspace's explicit conversions. The reason is mandatory. Requires inventory:adjust:create — granted to admins only until Phase 7 tunes roles. An inventory.movement.recorded event is written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryAdjustmentsCreate
     * @summary Record a manual stock adjustment
     * @request POST:/api/v1/workspace/inventory/adjustments
     * @secure
     */
    v1WorkspaceInventoryAdjustmentsCreate: (
      data: V1WorkspaceInventoryAdjustmentsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          movement: {
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            seq: number;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            ingredientId: string;
            type:
              | "receipt"
              | "depletion"
              | "waste"
              | "count_adjustment"
              | "manual_adjustment";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            quantity: number;
            /** @maxLength 50 */
            unit: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitCost: number | null;
            sourceType: "purchase_order" | "stock_count" | "order" | null;
            /** @format uuid */
            sourceId: string | null;
            actorUserId: string | null;
            /** @maxLength 255 */
            reason: string | null;
            /** @format date-time */
            createdAt: string;
          };
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/adjustments`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every supplier of the workspace named by the x-workspace-id header in name order, archived ones included. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventorySuppliersList
     * @summary List the active workspace's suppliers
     * @request GET:/api/v1/workspace/inventory/suppliers
     * @secure
     */
    v1WorkspaceInventorySuppliersList: (params: RequestParams = {}) =>
      this.request<
        {
          suppliers: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 255 */
            email: string | null;
            /** @maxLength 50 */
            phone: string | null;
            notes: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/suppliers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a supplier in the workspace named by the x-workspace-id header. The actor is taken from the session; a supplier.created audit row and an inventory.supplier.created event are written on the same transaction. Requires inventory:supplier:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags inventory
     * @name V1WorkspaceInventorySuppliersCreate
     * @summary Create a supplier in the active workspace
     * @request POST:/api/v1/workspace/inventory/suppliers
     * @secure
     */
    v1WorkspaceInventorySuppliersCreate: (
      data: V1WorkspaceInventorySuppliersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          supplier: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 255 */
            email: string | null;
            /** @maxLength 50 */
            phone: string | null;
            notes: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/suppliers`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a supplier's name, contact fields, notes, and/or active flag. A no-change request returns the current row without writing an audit row. Requires inventory:supplier:update; a supplier.updated audit row with the field-level diff and an inventory.supplier.updated event are written on the same transaction. A supplier of another workspace is indistinguishable from a missing one and reported as not found. Suppliers are never hard-deleted — deactivate with isActive=false.
     *
     * @tags inventory
     * @name V1WorkspaceInventorySuppliersPartialUpdate
     * @summary Update a supplier of the active workspace
     * @request PATCH:/api/v1/workspace/inventory/suppliers/{supplierId}
     * @secure
     */
    v1WorkspaceInventorySuppliersPartialUpdate: (
      { supplierId }: V1WorkspaceInventorySuppliersPartialUpdateParams,
      data: V1WorkspaceInventorySuppliersPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          supplier: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /** @maxLength 255 */
            email: string | null;
            /** @maxLength 50 */
            phone: string | null;
            notes: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/suppliers/${supplierId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's purchase orders, newest first, with their supplier names. Lines are not included — the by-id read carries them. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersList
     * @summary List the active workspace's purchase orders
     * @request GET:/api/v1/workspace/inventory/purchase-orders
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersList: (params: RequestParams = {}) =>
      this.request<
        {
          purchaseOrders: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a draft purchase order for a supplier of the workspace, with its lines (ingredient, ordered quantity in any unit the workspace can convert to the ingredient's base unit, and per-line-unit cost in integer minor units). The supplier and every ingredient must belong to the workspace; a unit pair without an explicit conversion is rejected as a conflict; an ingredient may appear on at most one line. Requires inventory:purchase:create; a purchase_order.created audit row and an inventory.purchase_order.created event are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersCreate
     * @summary Create a draft purchase order in the active workspace
     * @request POST:/api/v1/workspace/inventory/purchase-orders
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersCreate: (
      data: V1WorkspaceInventoryPurchaseOrdersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              purchaseOrderId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              unitCost: number;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              receivedQuantity: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the purchase order with its lines (ordered and received quantities per line). A purchase order of another workspace is indistinguishable from a missing one and reported as not found. Requires inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersDetail
     * @summary Read a purchase order of the active workspace
     * @request GET:/api/v1/workspace/inventory/purchase-orders/{purchaseOrderId}
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersDetail: (
      { purchaseOrderId }: V1WorkspaceInventoryPurchaseOrdersDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              purchaseOrderId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              unitCost: number;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              receivedQuantity: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders/${purchaseOrderId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Moves a draft purchase order to sent. A purchase_order.sent audit row and an inventory.purchase_order.sent event are written on the same transaction. Requires inventory:purchase:update; an order in any other status is rejected as a conflict (re-sending a sent order is a no-op returning the current row).
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersSendCreate
     * @summary Send a purchase order to its supplier
     * @request POST:/api/v1/workspace/inventory/purchase-orders/{purchaseOrderId}/send
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersSendCreate: (
      { purchaseOrderId }: V1WorkspaceInventoryPurchaseOrdersSendCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders/${purchaseOrderId}/send`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Records a delivery: each call carries the additional amount received now per line (in the line's ordered unit) and appends one receipt movement to the stock ledger per line, converted into the ingredient's base unit, with the per-line cost normalized to a per-base-unit integer (rounded half-up). Allowed while the order is sent or received (partial receives accumulate until closed); the first receive flips the status to received and stamps received_at. Over-receiving is allowed — the ledger is the truth. Requires inventory:purchase:update; a purchase_order.received audit row, one inventory.purchase_order.received event, and one inventory.movement.recorded event per line are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersReceiveCreate
     * @summary Record goods received on a purchase order
     * @request POST:/api/v1/workspace/inventory/purchase-orders/{purchaseOrderId}/receive
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersReceiveCreate: (
      {
        purchaseOrderId,
      }: V1WorkspaceInventoryPurchaseOrdersReceiveCreateParams,
      data: V1WorkspaceInventoryPurchaseOrdersReceiveCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              purchaseOrderId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              unitCost: number;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              receivedQuantity: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders/${purchaseOrderId}/receive`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Closes a received purchase order — the bookkeeping end state; further receives are refused after it. A purchase_order.closed audit row and an inventory.purchase_order.closed event are written on the same transaction. Requires inventory:purchase:update; an order in any other status is rejected as a conflict (closing a closed order is a no-op returning the current row).
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersCloseCreate
     * @summary Close a purchase order
     * @request POST:/api/v1/workspace/inventory/purchase-orders/{purchaseOrderId}/close
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersCloseCreate: (
      { purchaseOrderId }: V1WorkspaceInventoryPurchaseOrdersCloseCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders/${purchaseOrderId}/close`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Cancels a draft or sent purchase order — never one already receiving goods. A purchase_order.cancelled audit row and an inventory.purchase_order.cancelled event are written on the same transaction. Requires inventory:purchase:update; an order in any other status is rejected as a conflict (cancelling a cancelled order is a no-op returning the current row).
     *
     * @tags inventory
     * @name V1WorkspaceInventoryPurchaseOrdersCancelCreate
     * @summary Cancel a purchase order
     * @request POST:/api/v1/workspace/inventory/purchase-orders/{purchaseOrderId}/cancel
     * @secure
     */
    v1WorkspaceInventoryPurchaseOrdersCancelCreate: (
      { purchaseOrderId }: V1WorkspaceInventoryPurchaseOrdersCancelCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          purchaseOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            supplierId: string;
            status: "draft" | "sent" | "received" | "closed" | "cancelled";
            /** @format date-time */
            expectedAt: string | null;
            /** @format date-time */
            receivedAt: string | null;
            /** @maxLength 100 */
            reference: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            supplierName: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/purchase-orders/${purchaseOrderId}/cancel`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Without menuItemId: the workspace's current recipe versions only (every item/variant scope), item-name ordered. With menuItemId: every version of that item's recipe scopes, newest version first; variantId narrows to one scope. Line details live on the by-id read. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryRecipesList
     * @summary List recipe versions of the active workspace
     * @request GET:/api/v1/workspace/inventory/recipes
     * @secure
     */
    v1WorkspaceInventoryRecipesList: (
      query: V1WorkspaceInventoryRecipesListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          recipes: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            variantId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            yieldQty: number;
            isCurrent: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            menuItemName: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/recipes`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates the next recipe version for the item/variant scope (variantId null/omitted applies to all variants): version = max + 1 and is_current flips from the previous current row, so historical orders keep resolving against the version that was live when they happened. yield_qty is the portions one batch produces. Every line snapshots the ingredient's cost at creation (integer minor units) and must carry a unit the workspace can explicitly convert to the ingredient's base unit. The item, optional variant, and every ingredient must belong to the workspace; an ingredient may appear on at most one line. Requires inventory:recipe:create; a recipe.created audit row and an inventory.recipe.created event are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryRecipesCreate
     * @summary Create a recipe version for a menu item
     * @request POST:/api/v1/workspace/inventory/recipes
     * @secure
     */
    v1WorkspaceInventoryRecipesCreate: (
      data: V1WorkspaceInventoryRecipesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          recipe: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            variantId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            yieldQty: number;
            isCurrent: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            menuItemName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              recipeId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              wastePercent: number;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              costPerBaseUnit: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              ingredientName: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/recipes`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the recipe version with its BOM lines (ingredient names joined in), scoped through the parent item's workspace. With version=N, the addressed row's scope is read at that version instead — the history read (clients that only know the current version id can page through an item's recipe history). A recipe of another workspace is indistinguishable from a missing one and reported as not found. Requires inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryRecipesDetail
     * @summary Read a recipe version with its lines
     * @request GET:/api/v1/workspace/inventory/recipes/{recipeId}
     * @secure
     */
    v1WorkspaceInventoryRecipesDetail: (
      { recipeId, ...query }: V1WorkspaceInventoryRecipesDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          recipe: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            variantId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            yieldQty: number;
            isCurrent: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            menuItemName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              recipeId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              wastePercent: number;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              costPerBaseUnit: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              ingredientName: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/recipes/${recipeId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Revises the recipe by inserting the next version of the addressed row's scope: omitted fields clone the addressed version (ingredients omitted clones its lines, yieldQty omitted keeps it), the new row becomes the current one, and the old versions stay untouched for historical COGS. Validations match create (workspace-scoped item/variant/ingredients, explicit unit conversions, at most one line per ingredient). Requires inventory:recipe:update; a recipe.updated audit row and an inventory.recipe.updated event (keyed on the new version row) are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryRecipesPartialUpdate
     * @summary Revise a recipe — inserts the next version
     * @request PATCH:/api/v1/workspace/inventory/recipes/{recipeId}
     * @secure
     */
    v1WorkspaceInventoryRecipesPartialUpdate: (
      { recipeId }: V1WorkspaceInventoryRecipesPartialUpdateParams,
      data: V1WorkspaceInventoryRecipesPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          recipe: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            menuItemId: string;
            /** @format uuid */
            variantId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            yieldQty: number;
            isCurrent: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            menuItemName: string;
            lines: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              recipeId: string;
              /** @format uuid */
              ingredientId: string;
              /**
               * @min -9007199254740991
               * @max 9007199254740991
               */
              quantity: number;
              /** @maxLength 50 */
              unit: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              wastePercent: number;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              costPerBaseUnit: number;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              ingredientName: string;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/recipes/${recipeId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Replaces the modifier's ingredient depletion set from a full list — rows in the list replace the current set entirely, and an empty list clears it. Every ingredient must belong to the workspace and carry a unit with an explicit conversion to the ingredient's base unit; an ingredient may appear at most once. The modifier must belong to the workspace through its group. Requires inventory:recipe:update; one modifier_ingredient_link.updated audit row (anchored on the modifier) and one inventory.modifier_ingredient.updated event are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryModifiersIngredientsUpdate
     * @summary Replace a modifier's depletion set
     * @request PUT:/api/v1/workspace/inventory/modifiers/{modifierId}/ingredients
     * @secure
     */
    v1WorkspaceInventoryModifiersIngredientsUpdate: (
      { modifierId }: V1WorkspaceInventoryModifiersIngredientsUpdateParams,
      data: V1WorkspaceInventoryModifiersIngredientsUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          links:
            | {
                /** @format uuid */
                id: string;
                /** @format uuid */
                modifierId: string;
                /** @format uuid */
                ingredientId: string;
                /**
                 * @min -9007199254740991
                 * @max 9007199254740991
                 */
                quantity: number;
                /** @maxLength 50 */
                unit: string;
                /** @format date-time */
                createdAt: string;
                /** @format date-time */
                updatedAt: string;
                ingredientName: string;
              }[]
            | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/modifiers/${modifierId}/ingredients`,
        method: "PUT",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's stock counts, newest first. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryCountsList
     * @summary List the active workspace's stock counts
     * @request GET:/api/v1/workspace/inventory/counts
     * @secure
     */
    v1WorkspaceInventoryCountsList: (params: RequestParams = {}) =>
      this.request<
        {
          counts: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            status: "open" | "completed";
            /** @format date-time */
            completedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/counts`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Opens a physical stock count — one open count per workspace at a time (a second one is rejected as a conflict). The count sheet is held by the client until completion; the api stores no lines while the count is open. Requires inventory:count:create; a stock_count.created audit row and an inventory.stock_count.created event are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryCountsCreate
     * @summary Open a stock count in the active workspace
     * @request POST:/api/v1/workspace/inventory/counts
     * @secure
     */
    v1WorkspaceInventoryCountsCreate: (params: RequestParams = {}) =>
      this.request<
        {
          count: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            status: "open" | "completed";
            /** @format date-time */
            completedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/counts`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Completes the open stock count: each counted line's theoretical balance is read from the ledger, the counted quantity is converted into the ingredient's base unit, and the variance (counted - theoretical) is appended as one count_adjustment movement (source: this count) — zero-variance lines included, the count is the reconciliation record. The count flips to completed with completed_at, and the response carries every line with its theoretical balance and variance. Requires inventory:count:update; a stock_count.completed audit row, one inventory.stock_count.completed event, and one inventory.movement.recorded event per line are written on the same transaction.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryCountsCompleteCreate
     * @summary Complete a stock count from its counted lines
     * @request POST:/api/v1/workspace/inventory/counts/{countId}/complete
     * @secure
     */
    v1WorkspaceInventoryCountsCompleteCreate: (
      { countId }: V1WorkspaceInventoryCountsCompleteCreateParams,
      data: V1WorkspaceInventoryCountsCompleteCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          count: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            status: "open" | "completed";
            /** @format date-time */
            completedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            lines: {
              ingredientId: string;
              ingredientName: string;
              countedQuantity: number;
              unit: string;
              theoretical: number;
              variance: number;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/counts/${countId}/complete`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's par levels with their ingredient names, ingredient first. Requires membership of the workspace's organization and inventory:read.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryParLevelsList
     * @summary List the active workspace's par levels
     * @request GET:/api/v1/workspace/inventory/par-levels
     * @secure
     */
    v1WorkspaceInventoryParLevelsList: (params: RequestParams = {}) =>
      this.request<
        {
          levels: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            ingredientId: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            parQuantity: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            reorderThreshold: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            ingredientName: string | null;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/par-levels`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Replaces the workspace's par configuration from a full list: rows in the list are upserted (inserted or updated), par rows for ingredients absent from it are deleted — a PUT carries the whole state. par_quantity is what the shelf should hold after a full restock; reorder_threshold is the on-hand level at or below which the ingredient appears in the below-par stock report. Requires inventory:ingredient:update; one par_level audit row per created/updated/deleted level is written on the same transaction, anchored on the ingredient id.
     *
     * @tags inventory
     * @name V1WorkspaceInventoryParLevelsUpdate
     * @summary Replace the active workspace's par levels
     * @request PUT:/api/v1/workspace/inventory/par-levels
     * @secure
     */
    v1WorkspaceInventoryParLevelsUpdate: (
      data: V1WorkspaceInventoryParLevelsUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          levels: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            ingredientId: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            parQuantity: number;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            reorderThreshold: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/inventory/par-levels`,
        method: "PUT",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every section of the workspace named by the x-workspace-id header in position order (archived ones included; the floor grid read hides them). Requires membership of the workspace's organization and floor:read.
     *
     * @tags floor
     * @name V1WorkspaceFloorSectionsList
     * @summary List the active workspace's floor sections
     * @request GET:/api/v1/workspace/floor/sections
     * @secure
     */
    v1WorkspaceFloorSectionsList: (params: RequestParams = {}) =>
      this.request<
        {
          sections: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/sections`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a section in the workspace named by the x-workspace-id header, appended to the end of the current order (max position + 1) unless a position is supplied. The actor is taken from the session; a floor_section.created audit row and a floor.section.created event are written on the same transaction. Requires floor:section:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags floor
     * @name V1WorkspaceFloorSectionsCreate
     * @summary Create a floor section in the active workspace
     * @request POST:/api/v1/workspace/floor/sections
     * @secure
     */
    v1WorkspaceFloorSectionsCreate: (
      data: V1WorkspaceFloorSectionsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          section: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/sections`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a section's name and/or position. A no-change request returns the current row without writing an audit row. Requires floor:section:update; a floor_section.updated audit row with the field-level diff and a floor.section.updated event are written on the same transaction. A section of another workspace is indistinguishable from a missing one and reported as not found; a name already used in the workspace is rejected as a conflict.
     *
     * @tags floor
     * @name V1WorkspaceFloorSectionsPartialUpdate
     * @summary Update a floor section of the active workspace
     * @request PATCH:/api/v1/workspace/floor/sections/{sectionId}
     * @secure
     */
    v1WorkspaceFloorSectionsPartialUpdate: (
      { sectionId }: V1WorkspaceFloorSectionsPartialUpdateParams,
      data: V1WorkspaceFloorSectionsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          section: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/sections/${sectionId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the section (is_active = false) rather than deleting it — its tables keep their assignment and the feed stays readable. Requires floor:section:delete; a floor_section.archived audit row and a floor.section.archived event are written on the same transaction. A section of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags floor
     * @name V1WorkspaceFloorSectionsDelete
     * @summary Archive a floor section of the active workspace
     * @request DELETE:/api/v1/workspace/floor/sections/{sectionId}
     * @secure
     */
    v1WorkspaceFloorSectionsDelete: (
      { sectionId }: V1WorkspaceFloorSectionsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          section: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/sections/${sectionId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the operational floor grid: active sections (position order) each with their active, unmerged tables, plus active unsectioned tables at the root. Merged children are hidden under their parent until a split restores them. Requires membership of the workspace's organization and floor:read.
     *
     * @tags floor
     * @name V1WorkspaceFloorList
     * @summary Read the active workspace's floor grid
     * @request GET:/api/v1/workspace/floor
     * @secure
     */
    v1WorkspaceFloorList: (params: RequestParams = {}) =>
      this.request<
        {
          sections: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            tables: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              workspaceId: string;
              /** @format uuid */
              sectionId: string | null;
              /** @maxLength 50 */
              name: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              seatCount: number;
              state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
              /**
               * @min -2147483648
               * @max 2147483647
               */
              posX: number | null;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              posY: number | null;
              /** @format uuid */
              mergedIntoId: string | null;
              isActive: boolean;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
            }[];
          }[];
          tables: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every table of the workspace named by the x-workspace-id header, including archived and merged rows (the grid read applies the operational hiding). Requires floor:read.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesList
     * @summary List the active workspace's tables
     * @request GET:/api/v1/workspace/floor/tables
     * @secure
     */
    v1WorkspaceFloorTablesList: (params: RequestParams = {}) =>
      this.request<
        {
          tables: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a table starting in the free state; the section, when supplied, must belong to the workspace. The actor is taken from the session; a floor_table.created audit row, the creation state-history row, and a floor.table.created event are written on the same transaction. Requires floor:table:create; a name already used in the workspace is rejected as a conflict.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesCreate
     * @summary Create a table in the active workspace
     * @request POST:/api/v1/workspace/floor/tables
     * @secure
     */
    v1WorkspaceFloorTablesCreate: (
      data: V1WorkspaceFloorTablesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns a single table scoped to the x-workspace-id workspace. Requires floor:read; a table of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesDetail
     * @summary Read a table of the active workspace
     * @request GET:/api/v1/workspace/floor/tables/{tableId}
     * @secure
     */
    v1WorkspaceFloorTablesDetail: (
      { tableId }: V1WorkspaceFloorTablesDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a table's name, seat count, section, and/or layout position. A no-change request returns the current row without writing an audit row. Requires floor:table:update; a floor_table.updated audit row with the field-level diff and a floor.table.updated event are written on the same transaction. A table of another workspace is indistinguishable from a missing one and reported as not found; a name already used in the workspace is rejected as a conflict.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesPartialUpdate
     * @summary Update a table of the active workspace
     * @request PATCH:/api/v1/workspace/floor/tables/{tableId}
     * @secure
     */
    v1WorkspaceFloorTablesPartialUpdate: (
      { tableId }: V1WorkspaceFloorTablesPartialUpdateParams,
      data: V1WorkspaceFloorTablesPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Archives the table (is_active = false) rather than deleting it — order references and state history stay readable. Only a free table with nothing merged into it can be archived. Requires floor:table:delete; a floor_table.archived audit row and a floor.table.archived event are written on the same transaction. A table of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesDelete
     * @summary Archive a table of the active workspace
     * @request DELETE:/api/v1/workspace/floor/tables/{tableId}
     * @secure
     */
    v1WorkspaceFloorTablesDelete: (
      { tableId }: V1WorkspaceFloorTablesDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Saves pos_x/pos_y for the supplied tables in one call; every table must belong to the x-workspace-id workspace — one unknown id fails the whole save. Only actually-moved tables write audit rows and floor.table.updated events. Requires floor:table:update.
     *
     * @tags floor
     * @name V1WorkspaceFloorLayoutUpdate
     * @summary Bulk-save the floor grid layout
     * @request PUT:/api/v1/workspace/floor/layout
     * @secure
     */
    v1WorkspaceFloorLayoutUpdate: (
      data: V1WorkspaceFloorLayoutUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          tables: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/layout`,
        method: "PUT",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Applies a state transition ({ to, reason? }): free -> seated -> ordered -> bill_requested -> dirty -> free, with the exceptional seated -> free walk-out edge that requires a reason. The ordered and bill_requested edges arrive with the order engine (Phase 4); payment settlement (Phase 6) drives dirty. Illegal transitions and transitions on merged children are rejected as conflicts. Every applied transition appends a table_state_history row, writes a floor_table.state_changed audit row, and emits floor.table.state_changed. Requires floor:table:update.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesStateCreate
     * @summary Move a table along the state machine
     * @request POST:/api/v1/workspace/floor/tables/{tableId}/state
     * @secure
     */
    v1WorkspaceFloorTablesStateCreate: (
      { tableId }: V1WorkspaceFloorTablesStateCreateParams,
      data: V1WorkspaceFloorTablesStateCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}/state`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Walk-in seating ({ partySize }): the only route into the seated state, legal from free only. A merged child cannot be seated. Appends the state-history row, writes a floor_table.seated audit row, and emits floor.table.seated. Requires floor:table:update. For reservations use the reservation seat endpoint, which also enforces capacity.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesSeatCreate
     * @summary Seat a walk-in party at a table
     * @request POST:/api/v1/workspace/floor/tables/{tableId}/seat
     * @secure
     */
    v1WorkspaceFloorTablesSeatCreate: (
      { tableId }: V1WorkspaceFloorTablesSeatCreateParams,
      data: V1WorkspaceFloorTablesSeatCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}/seat`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Points merged_into_id at the parent for the supplied child tables — they disappear from the grid and cannot be seated or transitioned until a split restores them. Children must be free, active, unmerged, and must not carry their own merged children. History rows record the structural change per child; floor.table.merged events fire per child. Requires floor:table:merge.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesMergeCreate
     * @summary Merge tables into a parent
     * @request POST:/api/v1/workspace/floor/tables/{tableId}/merge
     * @secure
     */
    v1WorkspaceFloorTablesMergeCreate: (
      { tableId }: V1WorkspaceFloorTablesMergeCreateParams,
      data: V1WorkspaceFloorTablesMergeCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}/merge`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Clears merged_into_id on every child pointing at the table, restoring them to the grid. A table with nothing merged into it is rejected as a conflict. History rows record the structural change per child; floor.table.split events fire per child. Requires floor:table:split.
     *
     * @tags floor
     * @name V1WorkspaceFloorTablesSplitCreate
     * @summary Split a merge parent back into its tables
     * @request POST:/api/v1/workspace/floor/tables/{tableId}/split
     * @secure
     */
    v1WorkspaceFloorTablesSplitCreate: (
      { tableId }: V1WorkspaceFloorTablesSplitCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          table: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            sectionId: string | null;
            /** @maxLength 50 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatCount: number;
            state: "free" | "seated" | "ordered" | "bill_requested" | "dirty";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posX: number | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            posY: number | null;
            /** @format uuid */
            mergedIntoId: string | null;
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/tables/${tableId}/split`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns every reservation of the workspace named by the x-workspace-id header, earliest scheduled first. Requires membership of the workspace's organization and floor:read.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsList
     * @summary List the active workspace's reservations
     * @request GET:/api/v1/workspace/floor/reservations
     * @secure
     */
    v1WorkspaceFloorReservationsList: (params: RequestParams = {}) =>
      this.request<
        {
          reservations: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a pending reservation; the table, when pre-assigned, must belong to the workspace. The actor is taken from the session and recorded as the creator; a reservation.created audit row and a floor.reservation.created event are written on the same transaction. Requires floor:reservation:create.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsCreate
     * @summary Create a reservation in the active workspace
     * @request POST:/api/v1/workspace/floor/reservations
     * @secure
     */
    v1WorkspaceFloorReservationsCreate: (
      data: V1WorkspaceFloorReservationsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          reservation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns a single reservation scoped to the x-workspace-id workspace. Requires floor:read; a reservation of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsDetail
     * @summary Read a reservation of the active workspace
     * @request GET:/api/v1/workspace/floor/reservations/{reservationId}
     * @secure
     */
    v1WorkspaceFloorReservationsDetail: (
      { reservationId }: V1WorkspaceFloorReservationsDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          reservation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations/${reservationId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a reservation's details and/or status. Status moves follow the lifecycle: pending -> confirmed (also cancelled / no_show), confirmed -> cancelled / no_show; seating happens only through the seat endpoint, and a terminal reservation accepts no further changes. A no-change request returns the current row without writing an audit row. A transition's audit row uses the verb itself and the matching floor.reservation.* event is emitted; detail-only edits record as updated. Requires floor:reservation:update.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsPartialUpdate
     * @summary Update a reservation of the active workspace
     * @request PATCH:/api/v1/workspace/floor/reservations/{reservationId}
     * @secure
     */
    v1WorkspaceFloorReservationsPartialUpdate: (
      { reservationId }: V1WorkspaceFloorReservationsPartialUpdateParams,
      data: V1WorkspaceFloorReservationsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          reservation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations/${reservationId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes the reservation (planning records are not financial history). Requires floor:reservation:delete; a reservation.deleted audit row and a floor.reservation.deleted event are written on the same transaction. A reservation of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsDelete
     * @summary Delete a reservation of the active workspace
     * @request DELETE:/api/v1/workspace/floor/reservations/{reservationId}
     * @secure
     */
    v1WorkspaceFloorReservationsDelete: (
      { reservationId }: V1WorkspaceFloorReservationsDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          reservation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations/${reservationId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Seats the reservation at the supplied table: the reservation moves to seated with the table assigned and the table's state machine runs its free -> seated edge on the same transaction. The table must be free, active, and unmerged. Table capacity (seat_count >= party_size) is enforced unless overrideCapacity is set with a mandatory reason. Requires floor:reservation:update.
     *
     * @tags floor
     * @name V1WorkspaceFloorReservationsSeatCreate
     * @summary Seat a reservation at a table
     * @request POST:/api/v1/workspace/floor/reservations/{reservationId}/seat
     * @secure
     */
    v1WorkspaceFloorReservationsSeatCreate: (
      { reservationId }: V1WorkspaceFloorReservationsSeatCreateParams,
      data: V1WorkspaceFloorReservationsSeatCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          reservation: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @maxLength 100 */
            guestName: string;
            /** @maxLength 30 */
            guestPhone: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            partySize: number;
            /** @format date-time */
            scheduledFor: string;
            status:
              | "pending"
              | "confirmed"
              | "seated"
              | "cancelled"
              | "no_show";
            /** @format uuid */
            tableId: string | null;
            notes: string | null;
            createdBy: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/floor/reservations/${reservationId}/seat`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's orders, newest first, optionally filtered by status, type, and table. Requires membership of the workspace's organization and an effective workspace role (both tenant headers). Requires order:read.
     *
     * @tags orders
     * @name V1WorkspaceOrdersList
     * @summary List the active workspace's orders
     * @request GET:/api/v1/workspace/orders
     * @secure
     */
    v1WorkspaceOrdersList: (
      query: V1WorkspaceOrdersListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          orders: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a draft order: server-allocated per-workspace order number, a public status token, the default "Check 1", and zero totals. The table, when supplied, must belong to the workspace (seating is validated at place time). Idempotency-Key supported; no version needed (new rows start at version 1). Requires order:create.
     *
     * @tags orders
     * @name V1WorkspaceOrdersCreate
     * @summary Create a draft order
     * @request POST:/api/v1/workspace/orders
     * @secure
     */
    v1WorkspaceOrdersCreate: (
      data: V1WorkspaceOrdersCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the order with its line items (including the frozen modifier snapshots), courses, checks (with their line assignments), and discounts. Requires membership of the workspace's organization and an effective workspace role (both tenant headers). Requires order:read.
     *
     * @tags orders
     * @name V1WorkspaceOrdersDetail
     * @summary Read an order's full aggregate
     * @request GET:/api/v1/workspace/orders/{orderId}
     * @secure
     */
    v1WorkspaceOrdersDetail: (
      { orderId }: V1WorkspaceOrdersDetailParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          lineItems: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            itemName: string;
            /** @maxLength 100 */
            variantName: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitPrice: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxRate: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            quantity: number;
            status: "placed" | "fired" | "voided" | "comped";
            /** @format uuid */
            courseId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatNumber: number | null;
            note: string | null;
            /** @maxLength 255 */
            voidedReason: string | null;
            /** @maxLength 255 */
            compedReason: string | null;
            voidedByUserId: string | null;
            compedByUserId: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            modifiers: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              modifierId: string;
              /** @maxLength 100 */
              name: string;
              /**
               * @min -2147483648
               * @max 2147483647
               */
              priceDelta: number;
            }[];
          }[];
          courses: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            firedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
          checks: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            status: "open" | "paid" | "voided";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            lineItemIds: string[];
          }[];
          discounts: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string | null;
            /** @format uuid */
            checkId: string | null;
            type: "percent" | "amount";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            value: number;
            /** @maxLength 255 */
            reason: string;
            approvedByUserId: string;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Places the order. Dine-in orders require their table to be seated (or already ordered) — a free table must be seated first; placing on a seated table drives the floor's seated -> ordered edge on the same transaction. Emits order.placed. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersPlaceCreate
     * @summary Place a draft order (draft -> open)
     * @request POST:/api/v1/workspace/orders/{orderId}/place
     * @secure
     */
    v1WorkspaceOrdersPlaceCreate: (
      { orderId }: V1WorkspaceOrdersPlaceCreateParams,
      data: V1WorkspaceOrdersPlaceCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/place`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Cancels the order from draft/open/in_progress. Refused while any item has fired — void the fired items first (the kitchen story stays consistent). Emits order.cancelled. Requires order:cancel; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersCancelCreate
     * @summary Cancel an order (no fired items allowed)
     * @request POST:/api/v1/workspace/orders/{orderId}/cancel
     * @secure
     */
    v1WorkspaceOrdersCancelCreate: (
      { orderId }: V1WorkspaceOrdersCancelCreateParams,
      data: V1WorkspaceOrdersCancelCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/cancel`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Sets the order's customer name and/or phone (takeaway/delivery contact, scope 43). A no-change request returns the current row. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersCustomerCreate
     * @summary Attach customer contact info
     * @request POST:/api/v1/workspace/orders/{orderId}/customer
     * @secure
     */
    v1WorkspaceOrdersCustomerCreate: (
      { orderId }: V1WorkspaceOrdersCustomerCreateParams,
      data: V1WorkspaceOrdersCustomerCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/customer`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Sets the order's notes ("gate code 4482", allergies). A no-change request returns the current row. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersNotesCreate
     * @summary Attach order notes
     * @request POST:/api/v1/workspace/orders/{orderId}/notes
     * @secure
     */
    v1WorkspaceOrdersNotesCreate: (
      { orderId }: V1WorkspaceOrdersNotesCreateParams,
      data: V1WorkspaceOrdersNotesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/notes`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Adds line items (menu item, optional variant, modifier selections, quantity, seat, note, optional course). Prices resolve server-side from the catalog and are snapshotted with names and the tax rate; the client never sends money. Every item must be active, in-window, and not sold out; every modifier must belong to a group attached to the item; items land on the order's first open check. Requires order:item:add; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsCreate
     * @summary Add line items to an order
     * @request POST:/api/v1/workspace/orders/{orderId}/items
     * @secure
     */
    v1WorkspaceOrdersItemsCreate: (
      { orderId }: V1WorkspaceOrdersItemsCreateParams,
      data: V1WorkspaceOrdersItemsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          lineItems: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            itemName: string;
            /** @maxLength 100 */
            variantName: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitPrice: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxRate: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            quantity: number;
            status: "placed" | "fired" | "voided" | "comped";
            /** @format uuid */
            courseId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatNumber: number | null;
            note: string | null;
            /** @maxLength 255 */
            voidedReason: string | null;
            /** @maxLength 255 */
            compedReason: string | null;
            voidedByUserId: string | null;
            compedByUserId: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Edits a line item's quantity, seat number, and/or note before it fires. A fired line is frozen — corrections go through void/comp. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsPartialUpdate
     * @summary Edit a pre-fire line item
     * @request PATCH:/api/v1/workspace/orders/{orderId}/items/{lineItemId}
     * @secure
     */
    v1WorkspaceOrdersItemsPartialUpdate: (
      { orderId, lineItemId }: V1WorkspaceOrdersItemsPartialUpdateParams,
      data: V1WorkspaceOrdersItemsPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          lineItem: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            itemName: string;
            /** @maxLength 100 */
            variantName: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitPrice: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxRate: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            quantity: number;
            status: "placed" | "fired" | "voided" | "comped";
            /** @format uuid */
            courseId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatNumber: number | null;
            note: string | null;
            /** @maxLength 255 */
            voidedReason: string | null;
            /** @maxLength 255 */
            compedReason: string | null;
            voidedByUserId: string | null;
            compedByUserId: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items/${lineItemId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Removes a line item that has not fired (hard delete — there is nothing to keep). A fired item is voided instead, never deleted. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsDelete
     * @summary Remove a pre-fire line item
     * @request DELETE:/api/v1/workspace/orders/{orderId}/items/{lineItemId}
     * @secure
     */
    v1WorkspaceOrdersItemsDelete: (
      { orderId, lineItemId }: V1WorkspaceOrdersItemsDeleteParams,
      data: V1WorkspaceOrdersItemsDeletePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items/${lineItemId}`,
        method: "DELETE",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Voids a placed or fired line item with a mandatory reason: the row stays, the status flips to voided, the actor is recorded, and the totals drop the line. Requires order:item:void; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsVoidCreate
     * @summary Void a line item (reason mandatory)
     * @request POST:/api/v1/workspace/orders/{orderId}/items/{lineItemId}/void
     * @secure
     */
    v1WorkspaceOrdersItemsVoidCreate: (
      { orderId, lineItemId }: V1WorkspaceOrdersItemsVoidCreateParams,
      data: V1WorkspaceOrdersItemsVoidCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          lineItem: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            itemName: string;
            /** @maxLength 100 */
            variantName: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitPrice: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxRate: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            quantity: number;
            status: "placed" | "fired" | "voided" | "comped";
            /** @format uuid */
            courseId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatNumber: number | null;
            note: string | null;
            /** @maxLength 255 */
            voidedReason: string | null;
            /** @maxLength 255 */
            compedReason: string | null;
            voidedByUserId: string | null;
            compedByUserId: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items/${lineItemId}/void`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Comps a placed or fired line item with a mandatory reason: the kitchen made it, the guest does not pay. The actor is recorded on the row and in the audit trail. Requires order:item:comp — a workspace admin grant, or the organization-level grant (org owner/admin); version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsCompCreate
     * @summary Comp a line item (manager approval)
     * @request POST:/api/v1/workspace/orders/{orderId}/items/{lineItemId}/comp
     * @secure
     */
    v1WorkspaceOrdersItemsCompCreate: (
      { orderId, lineItemId }: V1WorkspaceOrdersItemsCompCreateParams,
      data: V1WorkspaceOrdersItemsCompCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          lineItem: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            menuItemId: string;
            /** @maxLength 100 */
            itemName: string;
            /** @maxLength 100 */
            variantName: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            unitPrice: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxRate: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            quantity: number;
            status: "placed" | "fired" | "voided" | "comped";
            /** @format uuid */
            courseId: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            seatNumber: number | null;
            note: string | null;
            /** @maxLength 255 */
            voidedReason: string | null;
            /** @maxLength 255 */
            compedReason: string | null;
            voidedByUserId: string | null;
            compedByUserId: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items/${lineItemId}/comp`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Creates an unfired course on the order (position is the per-order sequence). Firing happens separately. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersCoursesCreate
     * @summary Create a course (firing round)
     * @request POST:/api/v1/workspace/orders/{orderId}/courses
     * @secure
     */
    v1WorkspaceOrdersCoursesCreate: (
      { orderId }: V1WorkspaceOrdersCoursesCreateParams,
      data: V1WorkspaceOrdersCoursesCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          course: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            firedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/courses`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Fires the course: its placed lines (plus the order's courseless "fire with the next course" lines) stamp to fired, the order flips to in_progress on the first fire, and order.course.fired emits — the event kitchen tickets (Phase 5) and inventory depletion consume. Requires order:edit; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersCoursesFireCreate
     * @summary Fire a course to the kitchen
     * @request POST:/api/v1/workspace/orders/{orderId}/courses/{courseId}/fire
     * @secure
     */
    v1WorkspaceOrdersCoursesFireCreate: (
      { orderId, courseId }: V1WorkspaceOrdersCoursesFireCreateParams,
      data: V1WorkspaceOrdersCoursesFireCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          course: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            position: number;
            /** @format date-time */
            firedAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/courses/${courseId}/fire`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Applies a discount to the whole order (no checkId) or to one of its open checks. percent values are basis points (1000 = 10%), amount values are minor units; the reason is mandatory and the session user records as the approver. Discounts are capped at the scope's payable subtotal. Requires order:discount:apply; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersDiscountsCreate
     * @summary Apply a discount (order- or check-level)
     * @request POST:/api/v1/workspace/orders/{orderId}/discounts
     * @secure
     */
    v1WorkspaceOrdersDiscountsCreate: (
      { orderId }: V1WorkspaceOrdersDiscountsCreateParams,
      data: V1WorkspaceOrdersDiscountsCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          discount: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string | null;
            /** @format uuid */
            checkId: string | null;
            type: "percent" | "amount";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            value: number;
            /** @maxLength 255 */
            reason: string;
            approvedByUserId: string;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/discounts`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Creates an additional open check on the order (name defaults to "Check N"). Requires order:check:create; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersChecksCreate
     * @summary Create an additional check
     * @request POST:/api/v1/workspace/orders/{orderId}/checks
     * @secure
     */
    v1WorkspaceOrdersChecksCreate: (
      { orderId }: V1WorkspaceOrdersChecksCreateParams,
      data: V1WorkspaceOrdersChecksCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          check: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            status: "open" | "paid" | "voided";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/checks`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Moves the named line items (currently on the source check) onto a new open check. The source check must be open and is left open even when emptied. Requires order:check:update; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersChecksSplitCreate
     * @summary Split lines off a check onto a new one
     * @request POST:/api/v1/workspace/orders/{orderId}/checks/{checkId}/split
     * @secure
     */
    v1WorkspaceOrdersChecksSplitCreate: (
      { orderId, checkId }: V1WorkspaceOrdersChecksSplitCreateParams,
      data: V1WorkspaceOrdersChecksSplitCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          check: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            status: "open" | "paid" | "voided";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/checks/${checkId}/split`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Folds the other open check into this one: its line items move over and the folded check voids (empty, settled by folding). Requires order:check:update; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersChecksMergeCreate
     * @summary Merge another open check into this one
     * @request POST:/api/v1/workspace/orders/{orderId}/checks/{checkId}/merge
     * @secure
     */
    v1WorkspaceOrdersChecksMergeCreate: (
      { orderId, checkId }: V1WorkspaceOrdersChecksMergeCreateParams,
      data: V1WorkspaceOrdersChecksMergeCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          check: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            orderId: string;
            /** @maxLength 100 */
            name: string;
            status: "open" | "paid" | "voided";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/checks/${checkId}/merge`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Moves a payable line item to another order of the workspace (its course assignment drops; its check assignment moves to the target's first open check). Both orders recompute totals and bump versions. Requires order:check:update; version mismatch is a 409.
     *
     * @tags orders
     * @name V1WorkspaceOrdersItemsTransferCreate
     * @summary Transfer a line item to another order
     * @request POST:/api/v1/workspace/orders/{orderId}/items/{lineItemId}/transfer
     * @secure
     */
    v1WorkspaceOrdersItemsTransferCreate: (
      { orderId, lineItemId }: V1WorkspaceOrdersItemsTransferCreateParams,
      data: V1WorkspaceOrdersItemsTransferCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          order: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          targetOrder: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            orderNumber: number;
            type: "dine_in" | "takeaway" | "delivery";
            status:
              | "draft"
              | "open"
              | "in_progress"
              | "completed"
              | "cancelled";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            version: number;
            /** @format uuid */
            tableId: string | null;
            /** @maxLength 100 */
            customerName: string | null;
            /** @maxLength 30 */
            customerPhone: string | null;
            /** @format uuid */
            publicToken: string | null;
            serverUserId: string | null;
            notes: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            subtotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            taxTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            discountTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            serviceTotal: number;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            total: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/orders/${orderId}/items/${lineItemId}/transfer`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the KDS queue for the workspace named by the x-workspace-id header: tickets oldest-first with their items, the frozen order-line snapshots, and per-item elapsed times for expediting. Without filters only the active queue (queued/preparing/ready) is returned; stationId narrows to one station's board and state selects an exact state, including the served/recalled history. Tickets are generated by events (fired courses), never by this route. Requires kitchen:read.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsList
     * @summary Read the kitchen ticket queue
     * @request GET:/api/v1/workspace/kitchen/tickets
     * @secure
     */
    v1WorkspaceKitchenTicketsList: (
      query: V1WorkspaceKitchenTicketsListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          tickets: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Moves a queued or recalled ticket to preparing and stamps started_at on its queued items (transition rows record every change). Requires kitchen:ticket:bump; a kitchen_ticket.updated audit row and a kitchen.ticket.updated event are written on the same transaction. A ticket of another workspace is indistinguishable from a missing one and reported as not found; an illegal transition (e.g. an already-preparing ticket) is a conflict.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsStartCreate
     * @summary Start a queued kitchen ticket
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/start
     * @secure
     */
    v1WorkspaceKitchenTicketsStartCreate: (
      { ticketId }: V1WorkspaceKitchenTicketsStartCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/start`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description First bump on a queued/preparing ticket marks every live item ready (stamping bumped_at and writing transition rows) and moves the ticket to ready, emitting kitchen.ticket.ready. A second bump on a ready ticket is the expo's terminal bump: the ticket is served and kitchen.ticket.served emits. Requires kitchen:ticket:bump; audit rows and events are written on the same transaction. A ticket of another workspace is indistinguishable from a missing one and reported as not found; a served or recalled ticket cannot be bumped and is a conflict.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsBumpCreate
     * @summary Bump a kitchen ticket
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/bump
     * @secure
     */
    v1WorkspaceKitchenTicketsBumpCreate: (
      { ticketId }: V1WorkspaceKitchenTicketsBumpCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/bump`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Reopens a served ticket (served -> recalled) within the recall window — 30 minutes from the serve stamp; beyond it the recall is a conflict. Every ready item re-queues (timers cleared, transition rows written) so the cook starts the ticket again. Requires kitchen:ticket:recall; a kitchen_ticket.recalled audit row and a kitchen.ticket.recalled event are written on the same transaction. A ticket of another workspace is indistinguishable from a missing one and reported as not found.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsRecallCreate
     * @summary Recall a recently served kitchen ticket
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/recall
     * @secure
     */
    v1WorkspaceKitchenTicketsRecallCreate: (
      { ticketId }: V1WorkspaceKitchenTicketsRecallCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/recall`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Moves a queued item to preparing with started_at stamped and a transition row written; a queued ticket whose first item starts follows to preparing. Requires kitchen:ticket:bump; a kitchen.ticket.updated event is written on the same transaction. A ticket or item of another workspace is indistinguishable from a missing one and reported as not found; an item not in the queued state is a conflict.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsItemsStartCreate
     * @summary Start one item on a kitchen ticket
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/items/{itemId}/start
     * @secure
     */
    v1WorkspaceKitchenTicketsItemsStartCreate: (
      { ticketId, itemId }: V1WorkspaceKitchenTicketsItemsStartCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/items/${itemId}/start`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Moves a preparing item to ready with bumped_at stamped and a transition row written. When every live item of the ticket is ready the ticket follows to ready and kitchen.ticket.ready emits; otherwise kitchen.ticket.updated. Requires kitchen:ticket:bump; a kitchen_ticket.ready audit row rides the ready edge. A ticket or item of another workspace is indistinguishable from a missing one and reported as not found; an item not in the preparing state is a conflict.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsItemsBumpCreate
     * @summary Bump one item on a kitchen ticket
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/items/{itemId}/bump
     * @secure
     */
    v1WorkspaceKitchenTicketsItemsBumpCreate: (
      { ticketId, itemId }: V1WorkspaceKitchenTicketsItemsBumpCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/items/${itemId}/bump`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Moves an un-bumped item (queued/preparing) to the station named in the body; a transition row with the destination named in the reason records the move (the grill is slammed, the veggie burger goes to saute). Requires kitchen:ticket:reroute; a kitchen.ticket.updated event is written on the same transaction. A ticket, item, or station of another workspace is indistinguishable from a missing one and reported as not found; a ready or voided item cannot be rerouted and is a conflict.
     *
     * @tags kitchen
     * @name V1WorkspaceKitchenTicketsItemsRerouteCreate
     * @summary Re-route a ticket item to another station
     * @request POST:/api/v1/workspace/kitchen/tickets/{ticketId}/items/{itemId}/reroute
     * @secure
     */
    v1WorkspaceKitchenTicketsItemsRerouteCreate: (
      { ticketId, itemId }: V1WorkspaceKitchenTicketsItemsRerouteCreateParams,
      data: V1WorkspaceKitchenTicketsItemsRerouteCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          ticket: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            /** @format uuid */
            orderId: string;
            /** @format uuid */
            courseId: string | null;
            /** @format uuid */
            tableId: string | null;
            /** @format uuid */
            stationId: string | null;
            state: "queued" | "preparing" | "ready" | "served" | "recalled";
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            sourceEventId: number;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            orderNumber: number;
            tableName: string | null;
            stationName: string | null;
            ageSeconds: number;
            items: {
              /** @format uuid */
              id: string;
              /** @format uuid */
              ticketId: string;
              /** @format uuid */
              lineItemId: string;
              /** @format uuid */
              stationId: string | null;
              state: "queued" | "preparing" | "ready" | "voided";
              /** @format date-time */
              startedAt: string | null;
              /** @format date-time */
              bumpedAt: string | null;
              /** @format date-time */
              createdAt: string;
              /** @format date-time */
              updatedAt: string;
              itemName: string;
              variantName: string | null;
              quantity: number;
              seatNumber: number | null;
              note: string | null;
              stationName: string | null;
              elapsedSeconds: number | null;
            }[];
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/kitchen/tickets/${ticketId}/items/${itemId}/reroute`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the workspace's audit rows, newest first — the human-readable context for workspace-scoped domain events (an event says what changed, the feed answers who changed it and what moved). Filterable to a single entity via entityType + entityId and paginated with the before cursor (the last-seen id from the previous page; never a count, so a concurrent insert cannot shift a page). Organization-level audit rows (workspace_id null) are never part of a workspace feed. Requires membership of the workspace's organization and activity:read.
     *
     * @tags activity
     * @name V1WorkspaceActivityList
     * @summary List the active workspace's activity feed
     * @request GET:/api/v1/workspace/activity
     * @secure
     */
    v1WorkspaceActivityList: (
      query: V1WorkspaceActivityListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          activity: {
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            id: number;
            /** @format uuid */
            organizationId: string;
            /** @format uuid */
            workspaceId: string | null;
            actorUserId: string | null;
            /** @maxLength 150 */
            actorLabel: string;
            /** @maxLength 20 */
            source: string;
            /** @maxLength 32 */
            action: string;
            /** @maxLength 64 */
            entityType: string;
            entityId: string;
            summary: string;
            changes: string | number | boolean | Record<string, any> | any[];
            metadata: string | number | boolean | Record<string, any> | any[];
            /** @format date-time */
            createdAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/activity`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Server-sent events stream of the workspace's domain events. Each message carries the delivery envelope { id (seq), type, workspaceId, occurredAt, payload } — payloads are notification-only (the entity id keyed per entity); refetch state through the entity's normal GET endpoint and the workspace activity feed. Message ids are event seqs: reconnect with since (or Last-Event-ID) to replay missed events before live fan-out resumes. Requires membership of the workspace's organization and event:read.
     *
     * @tags events
     * @name V1WorkspaceEventsList
     * @summary Stream the active workspace's domain events (SSE)
     * @request GET:/api/v1/workspace/events
     * @secure
     */
    v1WorkspaceEventsList: (
      query: V1WorkspaceEventsListParams = {},
      params: RequestParams = {},
    ) =>
      this.request<
        {
          connected: boolean;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/events`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the workspace's webhook subscriptions (url, event type filter, active flag). Secrets are never included — the plaintext is shown once, on create. Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksList
     * @summary List the active workspace's webhook subscriptions
     * @request GET:/api/v1/workspace/webhooks
     * @secure
     */
    v1WorkspaceWebhooksList: (params: RequestParams = {}) =>
      this.request<
        {
          subscriptions: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            url: string;
            eventTypes: string | number | boolean | Record<string, any> | any[];
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Registers an http(s) target the delivery worker POSTs event envelopes to, signed with X-RM-Signature (t=<unix>,v1=<hmac-sha256> over timestamp.body). eventTypes filters what is delivered (empty = all events; validated against the event registry). The server generates the signing secret, stores only its ciphertext, and returns the plaintext exactly once — store it now. Only events committed after creation are delivered. Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksCreate
     * @summary Create a webhook subscription in the active workspace
     * @request POST:/api/v1/workspace/webhooks
     * @secure
     */
    v1WorkspaceWebhooksCreate: (
      data: V1WorkspaceWebhooksCreatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          subscription: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            url: string;
            eventTypes: string | number | boolean | Record<string, any> | any[];
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
          secret: string | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the url, event type filter, and/or active flag of one of the workspace's subscriptions. A no-change request returns the current row. The secret cannot be changed here — rotation arrives with Phase 9. Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksPartialUpdate
     * @summary Update a webhook subscription
     * @request PATCH:/api/v1/workspace/webhooks/{id}
     * @secure
     */
    v1WorkspaceWebhooksPartialUpdate: (
      { id }: V1WorkspaceWebhooksPartialUpdateParams,
      data: V1WorkspaceWebhooksPartialUpdatePayload,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          subscription: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            url: string;
            eventTypes: string | number | boolean | Record<string, any> | any[];
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Hard-deletes one of the workspace's subscriptions; its pending deliveries stop being created (existing rows cascade away with it). Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksDelete
     * @summary Delete a webhook subscription
     * @request DELETE:/api/v1/workspace/webhooks/{id}
     * @secure
     */
    v1WorkspaceWebhooksDelete: (
      { id }: V1WorkspaceWebhooksDeleteParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          subscription: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            workspaceId: string;
            url: string;
            eventTypes: string | number | boolean | Record<string, any> | any[];
            isActive: boolean;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the subscription's delivery rows, newest event first, with each row's status (pending / delivered / dead_letter), attempt count, next attempt time, and last response code. Paginated with the before cursor (the last-seen event seq from the previous page). Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksDeliveriesList
     * @summary List a webhook subscription's deliveries
     * @request GET:/api/v1/workspace/webhooks/{id}/deliveries
     * @secure
     */
    v1WorkspaceWebhooksDeliveriesList: (
      { id, ...query }: V1WorkspaceWebhooksDeliveriesListParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          deliveries: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            subscriptionId: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            eventSeq: number;
            status: "pending" | "delivered" | "dead_letter";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            attempts: number;
            /** @format date-time */
            nextAttemptAt: string;
            /** @format date-time */
            lastAttemptAt: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            lastResponseCode: number | null;
            lastError: string | null;
            /** @format date-time */
            deliveredAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            eventType: string | null;
          }[];
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks/${id}/deliveries`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Resets one delivery for another round of attempts: status pending, attempts cleared, due immediately, so the next worker poll (within seconds) fires it. Already-pending deliveries are returned untouched — redelivery is idempotent on (subscription, event seq). Requires webhook:manage.
     *
     * @tags webhooks
     * @name V1WorkspaceWebhooksDeliveriesRedeliverCreate
     * @summary Redeliver a webhook delivery
     * @request POST:/api/v1/workspace/webhooks/{id}/deliveries/{deliveryId}/redeliver
     * @secure
     */
    v1WorkspaceWebhooksDeliveriesRedeliverCreate: (
      { id, deliveryId }: V1WorkspaceWebhooksDeliveriesRedeliverCreateParams,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          delivery: {
            /** @format uuid */
            id: string;
            /** @format uuid */
            subscriptionId: string;
            /**
             * @min -9007199254740991
             * @max 9007199254740991
             */
            eventSeq: number;
            status: "pending" | "delivered" | "dead_letter";
            /**
             * @min -2147483648
             * @max 2147483647
             */
            attempts: number;
            /** @format date-time */
            nextAttemptAt: string;
            /** @format date-time */
            lastAttemptAt: string | null;
            /**
             * @min -2147483648
             * @max 2147483647
             */
            lastResponseCode: number | null;
            lastError: string | null;
            /** @format date-time */
            deliveredAt: string | null;
            /** @format date-time */
            createdAt: string;
            /** @format date-time */
            updatedAt: string;
            eventType: string | null;
          } | null;
        },
        {
          message: string;
          code?: string;
          description?: string;
        }
      >({
        path: `/api/v1/workspace/webhooks/${id}/deliveries/${deliveryId}/redeliver`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
}
