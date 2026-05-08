
const profile = {
  name: 'Pauline',
  address: { city: 'Kigali', location: { lat: -1.9441, lng: 30.0619 } }
};
const emptyProfile = { name: null };

console.log(profile?.address?.location?.lat);
console.log(emptyProfile?.address?.location?.lat);
console.log(profile.address?.city ?? 'City not available');
console.log(emptyProfile.address?.city ?? 'City not available');

function parseJSON(str) {
  try {
    return JSON.parse(str);
  } catch {
    return "Invalid JSON";
  }
}

console.log(parseJSON('{"name":"Amina"}'));
console.log(parseJSON('not valid json'));
