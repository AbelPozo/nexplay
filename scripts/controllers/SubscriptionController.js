import { Subscription } from "../types/Subscription.js";

export class SubscriptionController {

    constructor() {
        this.subscriptions = [];
        this.selectedSubscription = null;
    }

    async LoadSubscriptions() {

        const response = await fetch("/data/subscriptions.json");
        const subscriptionsData = await response.json();

        this.subscriptions = subscriptionsData.map(subscription =>
            new Subscription(
                subscription.id,
                subscription.name,
                subscription.description,
                subscription.price,
                subscription.features,
                subscription.recommended
            )
        );

    }

    SelectSubscription(id) {

        this.selectedSubscription = this.subscriptions.find(subscription =>
            subscription.id === id
        );

    }

}