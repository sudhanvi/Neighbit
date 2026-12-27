import { createProfileSchema } from './schemas';

describe('createProfileSchema', () => {
  const validProfile = {
    userId: 'firebase-user-123',
    fullName: 'Test Resident',
    societyName: 'Green Valley Residency',
    address: 'Road 1, Kukatpally',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500072',
    flatNumber: 'A-101',
    residencyType: 'owner',
  };

  it('accepts a valid resident profile', () => {
    expect(createProfileSchema.safeParse(validProfile).success).toBe(true);
  });

  it('rejects an invalid pincode', () => {
    expect(createProfileSchema.safeParse({ ...validProfile, pincode: '123' }).success).toBe(false);
  });

  it('rejects an unsupported residency type', () => {
    expect(createProfileSchema.safeParse({ ...validProfile, residencyType: 'guest' }).success).toBe(false);
  });
});
