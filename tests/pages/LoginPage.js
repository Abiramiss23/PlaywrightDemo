class LoginPage{
    constructor(page) {
        this.page = page;

        this.username = page.getByPlaceholder('Username');
        this.pwd = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name: 'Login' });

    }

    async login(username,pwd) {
        await this.username.fill(username);
        await this.pwd.fill(pwd);
        await this.loginButton.click();
    }
}

module.exports = {LoginPage};