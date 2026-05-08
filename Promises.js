
function fakeGetUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: 'Amina', role: 'admin' });
      else reject(new Error('User not found'));
    }, 500);
  });
}

async function getUser() {
  try {
    const user = await fakeGetUser(1);
    console.log(user);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

async function getUserById(id) {
  try {
    const user = await fakeGetUser(id);
    console.log(user);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

getUser();
getUserById(99);
