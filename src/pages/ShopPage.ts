import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {

    readonly shopElement: Locator;
    readonly newArrival: Locator;
    readonly productName : Locator;
    readonly addTocardBtn : Locator;
    readonly checkOutBtn : Locator;
    readonly clearCart : Locator;

    public constructor(page: Page) {
        super(page);
        this.shopElement = page.getByText('Shop').first();
        this.newArrival = page.getByText('New Arrivals');
        this.productName = page.locator('.product-image-container').first();
        this.addTocardBtn = page.getByText('Add to cart');
        this.checkOutBtn = page.getByText('Checkout Now');
        this.clearCart = page.getByText('Clear Cart');
    }

    async openShop(){
        await this.shopElement.hover();
        await this.commonUtil.clickElement(this.newArrival);
        await this.commonUtil.clickElement(this.productName);
        await this.commonUtil.clickElement(this.addTocardBtn);
        await this.commonUtil.clickElement(this.checkOutBtn);
        await this.commonUtil.isElementVisible(this.clearCart);
    }

    /* without utils
      async openShop(): Promise<void> {
        await this.shopElement.hover();
        await this.newArrival.click();
        await this.productName.click();
        await this.addTocardBtn.click();
        await this.checkOutBtn.click();
        await expect(this.clearCart).toBeVisible();
    }*/
}
