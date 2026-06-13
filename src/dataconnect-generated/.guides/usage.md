# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createEvent, registerGuest, listEvents, getGuestDetails } from '@dataconnect/generated';


// Operation CreateEvent:  For variables, look at type CreateEventVars in ../index.d.ts
const { data } = await CreateEvent(dataConnect, createEventVars);

// Operation RegisterGuest:  For variables, look at type RegisterGuestVars in ../index.d.ts
const { data } = await RegisterGuest(dataConnect, registerGuestVars);

// Operation ListEvents: 
const { data } = await ListEvents(dataConnect);

// Operation GetGuestDetails:  For variables, look at type GetGuestDetailsVars in ../index.d.ts
const { data } = await GetGuestDetails(dataConnect, getGuestDetailsVars);


```