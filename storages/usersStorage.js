// This class lets us simulate interacting with a database.
class UsersStorage {
    constructor() {
        this.storage = {};
        this.id = 0;
    }

    addUser({ firstName, lastName, age, email, bio }) {
        const id = this.id;
        this.storage[id] = { id, firstName, lastName, age, email, bio };
        this.id++;
    }

    getUsers() {
        return Object.values(this.storage);
    }

    getUser(id) {
        return this.storage[id];
    }

    updateUser(id, { firstName, lastName, age, email, bio }) {
        this.storage[id] = { id, firstName, lastName, age, email, bio };
    }

    deleteUser(id) {
        delete this.storage[id];
    }

    searchUser(query) {
        const users = Object.values(this.storage);

        return users.filter((user) => {
            const lowerFirst = user.firstName.toLowerCase();
            const lowerLast = user.lastName.toLowerCase();
            const lowerEmail = user.email.toLowerCase();
            const lowerBio = user.bio.toLowerCase();

            const result =
                (query &&
                    (lowerFirst.includes(query.toLowerCase()) ||
                        lowerLast.includes(query.toLowerCase()))) ||
                lowerEmail.includes(query.toLowerCase()) ||
                lowerBio.includes(query.toLowerCase());

            if (query) return result;
            return false;
        });
    }
}

const usersStorage = new UsersStorage();

const initialUsers = [
    {
        firstName: "Vadym",
        lastName: "Kozak",
        age: 25,
        email: "vadym@example.com",
        bio: "Frontend dev",
    },
    {
        firstName: "Anna",
        lastName: "Bondar",
        age: 30,
        email: "anna@example.com",
        bio: "HR manager",
    },
    {
        firstName: "Oleh",
        lastName: "Shevchenko",
        age: 42,
        email: "oleh@example.com",
        bio: "",
    },
    {
        firstName: "Iryna",
        lastName: "Melnyk",
        age: 29,
        email: "iryna@example.com",
        bio: "Digital artist",
    },
    {
        firstName: "Taras",
        lastName: "Danylko",
        age: 35,
        email: "taras@example.com",
        bio: "Backend dev",
    },
    {
        firstName: "Nadia",
        lastName: "Kravets",
        age: 22,
        email: "nadia@example.com",
        bio: "",
    },
    {
        firstName: "Dmytro",
        lastName: "Lysenko",
        age: 38,
        email: "dmytro@example.com",
        bio: "PM",
    },
    {
        firstName: "Olena",
        lastName: "Tkachenko",
        age: 27,
        email: "olena@example.com",
        bio: "QA engineer",
    },
    {
        firstName: "Mykola",
        lastName: "Savchuk",
        age: 33,
        email: "mykola@example.com",
        bio: "",
    },
    {
        firstName: "Kateryna",
        lastName: "Yurchenko",
        age: 45,
        email: "kateryna@example.com",
        bio: "Data analyst",
    },
];

initialUsers.forEach((user) => usersStorage.addUser(user));

module.exports = usersStorage;
